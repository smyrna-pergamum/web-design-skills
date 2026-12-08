// Takes section screenshots (with a fluid-ink stroke and a click splash) of the example page with headless Chrome over the DevTools Protocol.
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
const PORT = 9333;
const profile = mkdtempSync(join(tmpdir(), 'shots-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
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
async function load() {
  await send("Page.navigate", { url: pathToFileURL(htmlPath).href });
  await sleep(3200);
  await evalJs(`(async()=>{await document.fonts.ready;document.documentElement.style.scrollBehavior="auto";return 1})()`);
}
async function mouse(type, x, y) {
  await send("Input.dispatchMouseEvent", { type, x, y, button: type === "mouseMoved" ? "none" : "left", buttons: type === "mousePressed" ? 1 : 0, clickCount: type === "mouseMoved" ? 0 : 1, pointerType: "mouse" });
}
// Paint a stroke of fluid ink and one click splash so the cursor effect shows in the picture.
async function ink(w, h) {
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    await mouse("mouseMoved", w * (0.08 + 0.5 * t), h * (0.78 - 0.25 * Math.sin(t * Math.PI)));
    await sleep(16);
  }
  await mouse("mousePressed", w * 0.6, h * 0.62);
  await mouse("mouseReleased", w * 0.6, h * 0.62);
  await sleep(350);
}
async function shot(name, scrollExpr, wait = 1400) {
  await evalJs(`(async()=>{window.scrollTo(0,${scrollExpr});return 1})()`);
  await sleep(wait);
  const { result } = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(outDir, name + ".png"), Buffer.from(result.data, "base64"));
  console.log("saved", name);
}
const top = sel => `document.querySelector("${sel}").getBoundingClientRect().top+scrollY`;
const pinned = f => `(()=>{const s=ScrollTrigger.getAll().find(t=>t.pin);return s?s.start+(s.end-s.start)*${f}:${top("#how")}})()`;

await send("Page.enable");
await viewport(1440, 900);
await load();
await ink(1440, 900);
await shot("01-hero", "0", 300);
await shot("02-steps", pinned(0.08));
await shot("03-steps-scrolled", pinned(0.7));
await shot("04-features", top("#features") + "+40");
await shot("05-features-cards", top("#features .grid") + "-60");
await shot("06-numbers", top("#numbers") + "-20", 2200);
await shot("07-screens", top("#screens") + "+20");
await shot("08-hashtags", top("#tags") + "-240");
await shot("09-download", top("#download") + "+120");
await shot("10-github-links", top("#github") + "-20");
await shot("11-footer", "document.body.scrollHeight-innerHeight");
await viewport(390, 844, true);
await load();
await shot("12-mobile-hero", "0");
await shot("13-mobile-globe", top("#globe") + "-120");
await shot("14-mobile-hashtags", top("#tags") + "-160");
await shot("15-mobile-numbers", top("#numbers .stats") + "-140", 2200);
ws.close(); chrome.kill();
