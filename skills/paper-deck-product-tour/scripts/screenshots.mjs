// Takes a screenshot of every slide of the example deck with headless Chrome over the DevTools Protocol.
// No dependencies: Node 22+ (global fetch + WebSocket) and an installed Chrome/Chromium/Edge.
// Usage: node scripts/screenshots.mjs example/index.html screenshots
//        CHROME="/path/to/chrome" node scripts/screenshots.mjs ...
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [,, htmlArg = 'example/index.html', outArg = 'screenshots'] = process.argv;
const htmlPath = resolve(htmlArg), outDir = resolve(outArg);
const CHROME = process.env.CHROME || {
  win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
}[process.platform] || 'google-chrome';
const PORT = 9334;
const profile = mkdtempSync(join(tmpdir(), 'shots-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));

let targets;
for (let i = 0; i < 50; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (targets.find(t => t.type === 'page')) break; } catch {}
  await sleep(200);
}
const page = targets.find(t => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

async function viewport(w, h, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
}
async function load(lang) {
  await send('Page.navigate', { url: pathToFileURL(htmlPath).href });
  await sleep(2600); // loader draws the hexagon, then the first slide enters
  await evalJs(`(async()=>{await document.fonts.ready;document.querySelector('[data-lang="${lang}"]').click();return 1})()`);
  await sleep(300);
}
async function capture(name) {
  const { result } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(outDir, name + '.png'), Buffer.from(result.data, 'base64'));
  console.log('saved', name);
}
// Desktop: the deck changes slides; click the dot and wait for the entrance (and the typed bubble).
async function slide(name, i, wait = 1700) {
  await evalJs(`document.querySelectorAll('.dots button')[${i}].click()`);
  await sleep(wait);
  await capture(name);
}
// Phones: the deck becomes a normal scrolling page.
async function scrollTo(name, sel) {
  await evalJs(`(async()=>{document.documentElement.style.scrollBehavior='auto';const el=document.querySelector('${sel}');window.scrollTo(0,el.getBoundingClientRect().top+scrollY);await new Promise(r=>setTimeout(r,700));return 1})()`);
  await capture(name);
}

const SLIDES = ['01-hero', '02-belief-panel', '03-flying-pages', '04-sheet-torn-paper', '05-design-sheet',
  '06-agent-bubble', '07-paper-stack-stamp', '08-phone-fan', '09-platform-cards', '10-download-cover'];

await send('Page.enable');
await viewport(1440, 900);
await load('en');
for (let i = 0; i < SLIDES.length; i++) await slide(SLIDES[i], i, i === 5 ? 5200 : 1700);
await load('de');
await slide('11-hero-de', 0);
await load('tr');
await slide('12-belief-tr', 1);
await viewport(390, 844, true);
await load('en');
await scrollTo('13-mobile-hero', '.s-hero');
await scrollTo('14-mobile-pages', '.s-tools');
await scrollTo('15-mobile-agent', '.s-ai');
await scrollTo('16-mobile-download', '.s-get');
await evalJs(`(()=>{try{localStorage.removeItem('ow-lang')}catch(e){}return 1})()`);
ws.close(); chrome.kill();
