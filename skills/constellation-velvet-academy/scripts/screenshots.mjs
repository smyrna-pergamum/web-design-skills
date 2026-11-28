// Takes the reference screenshots of the example site with headless Chrome over the DevTools Protocol.
// No dependencies: Node 22+ (global fetch + WebSocket) and an installed Chrome/Chromium/Edge.
// Usage: node scripts/screenshots.mjs example/index.html screenshots
//        CHROME="/path/to/chrome" node scripts/screenshots.mjs ...
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [,, htmlArg = 'example/index.html', outArg = 'screenshots'] = process.argv;
const htmlUrl = pathToFileURL(resolve(htmlArg)).href;
const outDir = resolve(outArg);
mkdirSync(outDir, { recursive: true });
const CHROME = process.env.CHROME || {
  win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
}[process.platform] || 'google-chrome';
const PORT = 9343;
const profile = mkdtempSync(join(tmpdir(), 'velvet-shots-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let targets = [];
for (let i = 0; i < 50; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (targets.find(t => t.type === 'page')) break; } catch { /* not up yet */ }
  await sleep(200);
}
const page = targets.find(t => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const run = async expr => (await send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true })).result?.result?.value;

async function viewport(w, h, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
}
async function load(lang = 'en', reduce = false) {
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }] });
  await send('Page.navigate', { url: htmlUrl });
  await sleep(1400);
  await run(`await document.fonts.ready; document.querySelector('[data-lang="${lang}"]').click(); document.documentElement.style.scrollBehavior='auto'; return 1`);
  await sleep(300);
}
async function capture(name) {
  const { result } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(outDir, name + '.png'), Buffer.from(result.data, 'base64'));
  console.log('saved', name);
}
async function at(name, sel, setup = '', wait = 900) {
  await run(`const el=document.querySelector('${sel}'); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 90); ${setup}; return 1`);
  await sleep(wait);
  await capture(name);
}
const reset = (extra = '') => run(`localStorage.clear(); ${extra}; return 1`);
const allDone = `localStorage.setItem('lumen-academy-v1', JSON.stringify({ name: 'Deniz Example', lang: 'en', theme: 'dark',
  done: ACADEMY.COURSES.map(c => c.id), quiz: Object.fromEntries(ACADEMY.COURSES.map(c => [c.id, 1])), xp: 1830,
  themes: ['dark', 'light'], days: ['2026-11-27', '2026-11-28'] }))`;

await send('Page.enable');
await send('Runtime.enable');
await viewport(1440, 900);
await load('en'); await reset(); await load('en');
await sleep(1500);
await capture('01-hero');
await at('02-progress', '.player');
await at('03-catalog', '#catalog');
await at('04-cards', '#grid', '', 1100);
await at('05-filter-topic', '#catalog', `document.querySelectorAll('#category-chips .chip')[3].click()`);
await run(`document.querySelector('#clear-filters').click(); return 1`);
await run(`document.querySelector('#grid .card-open').click(); return 1`); await sleep(900);
await capture('06-course-sheet');
await run(`document.querySelector('#detail-quiz').click(); return 1`); await sleep(700);
await run(`document.querySelectorAll('#quiz .option')[1].click(); return 1`); await sleep(500);
await capture('07-quiz-feedback');
await run(`for (let i = 0; i < 3; i++) { const o = document.querySelector('#quiz .option:not(:disabled)'); if (o) o.click(); document.querySelector('#quiz-foot .btn-primary').click(); } return 1`);
await sleep(700);
await capture('08-quiz-result');
await run(`document.querySelector('#quiz').close(); document.querySelectorAll('#grid .done-toggle')[1].click(); document.querySelectorAll('#grid .done-toggle')[2].click(); return 1`);
await sleep(600);
await at('09-progress-earned', '.player', '', 1200);
await reset(allDone); await load('en'); await sleep(1200);
await at('10-certificate-ready', '.cert-cta', '', 600);
await run(`document.querySelector('#cert-btn').click(); return 1`); await sleep(1200);
await capture('11-certificate');
await reset(); await load('en');
await run(`document.querySelector('#theme-toggle').click(); return 1`); await sleep(1500);
await capture('12-light-hero');
await at('13-light-cards', '#grid', '', 1100);
await run(`document.querySelector('#theme-toggle').click(); return 1`);
await load('tr'); await sleep(1500);
await capture('14-hero-tr');
await at('15-catalog-tr', '#catalog');
await load('en', true); await sleep(600);
await capture('16-reduced-motion');

await viewport(390, 844, true);
await reset(); await load('en'); await sleep(1500);
await capture('17-mobile-hero');
await at('18-mobile-cards', '#grid', '', 1100);
await run(`document.querySelector('#grid .card-open').click(); return 1`); await sleep(900);
await capture('19-mobile-sheet');
await run(`document.querySelector('#detail-quiz').click(); return 1`); await sleep(700);
await run(`document.querySelectorAll('#quiz .option')[0].click(); return 1`); await sleep(500);
await capture('20-mobile-quiz');

ws.close();
chrome.kill();
