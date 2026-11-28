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
const PORT = 9337;
const profile = mkdtempSync(join(tmpdir(), 'sonar-shots-'));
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
  await sleep(1600); // fonts + first reveal
  await run(`await document.fonts.ready; document.querySelector('[data-lang="${lang}"]').click(); document.documentElement.style.scrollBehavior='auto'; return 1`);
  await sleep(300);
}
async function capture(name) {
  const { result } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(outDir, name + '.png'), Buffer.from(result.data, 'base64'));
  console.log('saved', name);
}
async function at(name, sel, setup = '', wait = 1100) {
  await run(`const el=document.querySelector('${sel}'); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 68); ${setup}; return 1`);
  await sleep(wait);
  await capture(name);
}

await send('Page.enable');
await send('Runtime.enable');
await viewport(1440, 900);
await load('en');
await sleep(4200); // answer card finishes typing, first sonar ping lands
await capture('01-hero');
await at('02-helm-flow', '#helm', '', 3400);
await at('03-email-analysis', '#email', '', 3600);
await at('04-correlation', '#correlation', '', 3600);
await at('05-large-investigations', '#large', '', 3800);
await at('06-local-ai', '#local-ai', '', 2000);
await at('07-depth-sounding', '#depth', '', 5200);
await at('08-screens', '#screens', '', 1200);
await at('09-download', '#download', '', 1200);
await at('10-faq', '#faq', '', 900);
await run(`window.scrollTo(0, document.body.scrollHeight); return 1`);
await sleep(900);
await capture('11-footer');

await load('tr');
await sleep(4200);
await capture('12-hero-tr');
await at('13-depth-tr', '#depth', '', 5200);

await load('en', true);
await capture('14-reduced-motion');
await at('15-reduced-motion-depth', '#depth', '', 600);

// Phone 390x844
await viewport(390, 844, true);
await load('en');
await sleep(4000);
await capture('16-mobile-hero');
await at('17-mobile-answer', '.answer', '', 800);
await at('18-mobile-product', '#email', '', 3600);
await at('19-mobile-depth', '#sounder', '', 5200);
await run(`window.scrollTo(0,0); document.querySelector('#menuBtn').click(); return 1`);
await sleep(500);
await capture('20-mobile-menu');

ws.close();
chrome.kill();
