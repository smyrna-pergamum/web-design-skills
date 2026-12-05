// Takes the reference screenshots of the example site with headless Chrome over the DevTools Protocol.
// No dependencies: Node 22+ (global fetch + WebSocket) and an installed Chrome/Chromium/Edge.
// The page is served over a small local HTTP server: WebGL may not read video frames from file:// URLs.
// Usage: node scripts/screenshots.mjs example/index.html screenshots
//        CHROME="/path/to/chrome" node scripts/screenshots.mjs ...
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname, basename, extname, normalize } from 'node:path';

const [,, htmlArg = 'example/index.html', outArg = 'screenshots'] = process.argv;
const root = dirname(resolve(htmlArg));
const outDir = resolve(outArg);
mkdirSync(outDir, { recursive: true });

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4' };
const server = createServer(async (req, res) => {
  const path = normalize(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!path.startsWith(root)) { res.writeHead(403).end(); return; }
  try {
    const file = path.endsWith('\\') || path.endsWith('/') ? join(path, 'index.html') : path;
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const pageUrl = `http://127.0.0.1:${server.address().port}/${basename(htmlArg)}`;

const CHROME = process.env.CHROME || {
  win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
}[process.platform] || 'google-chrome';
const PORT = 9341;
const profile = mkdtempSync(join(tmpdir(), 'glass-shots-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--hide-scrollbars', '--no-first-run', '--autoplay-policy=no-user-gesture-required', '--use-angle=swiftshader',
  '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let targets = [];
for (let i = 0; i < 50; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (targets.find((t) => t.type === 'page')) break; } catch { /* not up yet */ }
  await sleep(200);
}
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const run = async (expr) => (await send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true })).result?.result?.value;

async function viewport(w, h, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
}
async function load(reduce = false) {
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }] });
  await send('Page.navigate', { url: pageUrl });
  await sleep(1500);
  await run(`await document.fonts.ready; document.documentElement.style.scrollBehavior='auto'; return 1`);
}
async function capture(name) {
  const { result } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(outDir, name + '.png'), Buffer.from(result.data, 'base64'));
  console.log('saved', name);
}
async function at(name, sel, wait = 1200) {
  await run(`const el=document.querySelector('${sel}'); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 76); return 1`);
  await sleep(wait);
  await capture(name);
}
// Moves the glass lens like a pointer would.
const pointer = (x, y) => send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });

await send('Page.enable');
await send('Runtime.enable');
await viewport(1440, 900);
await load();
await sleep(3500); // the backdrop video starts
await pointer(1020, 380);
await sleep(900);
await capture('01-hero');
await at('02-studio', '.studio');
await at('03-themes', '#themes');
await at('04-wallpapers', '#wallpapers', 1800);
await at('05-widgets', '#widgets', 1800);
await at('06-cats', '#cats');
await at('07-taskbar', '#taskbar');
await at('08-lock-screen', '.lock');
await at('09-download', '.get');
await run(`window.scrollTo(0, document.body.scrollHeight); return 1`);
await sleep(900);
await capture('10-footer');

await load(true);
await sleep(800);
await capture('11-reduced-motion');

// Phone 390x844
await viewport(390, 844, true);
await load();
await sleep(3500);
await capture('12-mobile-hero');
await at('13-mobile-studio', '.studio');
await at('14-mobile-cats', '#cats');
await at('15-mobile-download', '.get');

ws.close();
chrome.kill();
server.close();
