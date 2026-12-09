// Takes section screenshots of the example page with headless Chrome over the DevTools Protocol.
// No dependencies: Node 22+ (global fetch + WebSocket) and an installed Chrome/Chromium/Edge.
// Usage: node scripts/screenshots.mjs example/index.html screenshots
//        CHROME="/path/to/chrome" node scripts/screenshots.mjs ...
// The page loads GSAP, ScrollTrigger, Flip and Lenis from CDNs, so the machine needs network access.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [,, htmlArg = 'example/index.html', outArg = 'screenshots'] = process.argv;
const htmlPath = resolve(htmlArg), outDir = resolve(outArg);
mkdirSync(outDir, { recursive: true });
const CHROME = process.env.CHROME || {
  win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
}[process.platform] || 'google-chrome';
const PORT = 9341;
const profile = mkdtempSync(join(tmpdir(), 'shots-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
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

const viewport = (w, h, mobile = false) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
async function load(lang) {
  await send('Page.navigate', { url: pathToFileURL(htmlPath).href + '?lang=' + lang });
  await sleep(1500);
  await evalJs('document.fonts.ready.then(() => 1)');
  await sleep(3500); // loader, counter and hero intro
}
async function shot(name, scrollExpr, settle = 1400) {
  await evalJs(`(() => { window.scrollTo(0, ${scrollExpr}); return 1 })()`);
  await sleep(settle);
  const { result } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(outDir, name + '.png'), Buffer.from(result.data, 'base64'));
  console.log('saved', name);
}
const top = sel => `(document.querySelector('${sel}').getBoundingClientRect().top + scrollY)`;
// a point inside a pinned ScrollTrigger, f = 0..1 of its scroll distance
const pin = (test, f) => `(() => { const s = ScrollTrigger.getAll().find(t => t.pin && (${test})(t.pin)); return s ? s.start + (s.end - s.start) * ${f} : 0 })()`;
const bento = f => pin(`p => p.classList.contains('gallery-wrap')`, f);
const century = f => pin(`p => p.id === 'century'`, f);

await send('Page.enable');

await viewport(1440, 900);
await load('en');
await shot('01-hero', '0');
await shot('02-manifesto', `${top('#manifesto')} + 120`);
await shot('03-bento-grid', bento(0.02));
await shot('04-bento-open', bento(0.98));
await shot('05-catalogue', `${top('#catalogue')} + 140`);
await shot('06-century-intro', century(0.05));
await shot('07-century-years', century(0.42));
await shot('08-grades', `${top('#grades')}`);
await shot('09-ask', `${top('#ask')}`);
await shot('10-footer', 'document.documentElement.scrollHeight');

await load('de');
await shot('11-hero-de', '0');
await load('tr');
await shot('12-hero-tr', '0');

await viewport(390, 844, true);
await load('en');
await shot('13-mobile-hero', '0');
await shot('14-mobile-catalogue', `${top('#catalogue')}`);
await shot('15-mobile-century', century(0.3));

ws.close(); chrome.kill();
