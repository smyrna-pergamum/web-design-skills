# hud-radar-console — components

Copy-ready code for the style. The full working build is `../example/` (`index.html`, `assets/style.css`,
`assets/app.js`, `assets/i18n.js`). Everything below is taken from it.

## 1. Tokens

```css
:root {
  --bg: #04080d; --bg-2: #071421; --bg-3: #0e2434;
  --panel: rgba(8, 22, 34, .78); --panel-solid: #081622;
  --c: #22d3ee; --c-soft: rgba(34, 211, 238, .06); --c-line: rgba(34, 211, 238, .28);
  --o: #ff7a18; --o-hi: #ffc06b; --o-deep: #ff4d00; --o-soft: rgba(255, 122, 24, .08);
  --tx: #e6f6ff; --mu: #8eb0c2; --dim: #5b7b8c;
  --crit: #ff4d5e; --high: var(--o); --med: var(--o-hi); --low: var(--c); --ok: #34e3a4;
  --sans: "Manrope", system-ui, sans-serif;
  --mono: "Fira Code", ui-monospace, Consolas, monospace;
  --cut: 14px;
}
```

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&family=Manrope:wght@400;600;700;800&display=swap">
```

## 2. Atoms

```css
/* kicker chip with blinking status dot */
.kicker { display:inline-flex; align-items:center; gap:10px; padding:7px 12px; border:1px solid rgba(34,211,238,.35);
  background:var(--c-soft); font:500 12px/1 var(--mono); letter-spacing:.18em; text-transform:uppercase; color:var(--c); }
.kicker--o { border-color:rgba(255,122,24,.45); background:var(--o-soft); color:var(--o); }
.dot { width:8px; height:8px; border-radius:50%; background:currentColor; box-shadow:0 0 10px currentColor; animation:blink 1.6s infinite; }
@keyframes blink { 50% { opacity:.25; } }

/* chamfered panel with an orange tick */
.panel { position:relative; background:var(--panel); border:1px solid var(--c-line);
  clip-path:polygon(0 0, calc(100% - var(--cut)) 0, 100% var(--cut), 100% 100%, var(--cut) 100%, 0 calc(100% - var(--cut))); }
.panel::before { content:""; position:absolute; left:0; top:0; width:30px; height:2px; background:var(--o); box-shadow:0 0 8px var(--o); }
.code { display:block; margin-bottom:10px; font:700 13px/1 var(--mono); letter-spacing:.14em; color:var(--o); }

/* corner brackets: cyan top, orange bottom */
.brackets { position:absolute; inset:18px; pointer-events:none; opacity:.7; background-repeat:no-repeat;
  background:
    linear-gradient(var(--c),var(--c)) top left/40px 2px, linear-gradient(var(--c),var(--c)) top left/2px 40px,
    linear-gradient(var(--c),var(--c)) top right/40px 2px, linear-gradient(var(--c),var(--c)) top right/2px 40px,
    linear-gradient(var(--o),var(--o)) bottom left/40px 2px, linear-gradient(var(--o),var(--o)) bottom left/2px 40px,
    linear-gradient(var(--o),var(--o)) bottom right/40px 2px, linear-gradient(var(--o),var(--o)) bottom right/2px 40px; }

/* masked grid + scanlines */
.grid-bg { position:absolute; inset:0; pointer-events:none;
  background-image:linear-gradient(rgba(34,211,238,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,.07) 1px,transparent 1px);
  background-size:44px 44px;
  mask-image:radial-gradient(ellipse at 65% 50%,#000 25%,transparent 78%); }
.scanlines::after { content:""; position:absolute; inset:0; pointer-events:none;
  background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 1px,transparent 1px 3px); }

/* primary: orange gradient, opposite corners cut */
.btn { display:inline-flex; align-items:center; gap:14px; min-height:56px; padding:0 34px; border:0;
  font:700 15px/1 var(--sans); letter-spacing:.16em; text-transform:uppercase; color:#140900; text-decoration:none;
  background:linear-gradient(90deg,var(--o-hi),var(--o) 45%,var(--o-deep));
  clip-path:polygon(16px 0,100% 0,100% calc(100% - 16px),calc(100% - 16px) 100%,0 100%,0 16px);
  filter:drop-shadow(0 0 16px rgba(255,122,24,.55)); transition:filter .2s, transform .2s; }
.btn:hover { filter:drop-shadow(0 0 28px rgba(255,140,40,.95)); transform:translateY(-1px); }

/* secondary: cyan outline (orange variant for warnings) */
.link { display:inline-flex; align-items:center; min-height:44px; padding:0 18px; border:1px solid var(--c);
  background:var(--c-soft); color:var(--c); font-size:14px; font-weight:600; letter-spacing:.06em; text-decoration:none; }
.link:hover { background:rgba(34,211,238,.16); box-shadow:0 0 16px rgba(34,211,238,.35); }
.link--o { border-color:var(--o); background:var(--o-soft); color:var(--o); }
```

## 3. Hero

```html
<section class="hero scanlines">
  <div class="grid-bg" aria-hidden="true"></div>
  <div class="brackets" aria-hidden="true"></div>
  <div class="wrap hero__inner">           <!-- grid: 1.05fr .95fr -->
    <div>
      <p class="kicker"><span class="dot"></span>Product · v1.0 · Status</p>
      <h1>Plain white statement <span>orange turn.</span></h1>   <!-- h1 span { display:block; color:var(--o) } -->
      <p class="lead">One or two sentences. <b>Your</b> key word in bold.</p>
      <ol class="steps">                    <!-- 3 columns -->
        <li class="panel"><span class="code">01</span><strong>Verb</strong><small>One line.</small></li>
        …
      </ol>
      <div class="actions"><a class="btn" href="…">Primary <span class="arrow">&rarr;</span></a> <a class="link" href="…">Secondary</a></div>
      <p class="meta"><b>MIT</b> · platform · platform</p>
    </div>
    <div class="radar-wrap">…radar + feed…</div>
  </div>
</section>
```

## 4. Radar with contact feed

```html
<div class="radar-wrap">
  <div class="radar" id="radar" role="img" aria-label="Radar animation over demo findings">
    <div class="radar__sweep" id="sweep"></div>
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <defs><radialGradient id="core"><stop offset="0" stop-color="#fff4cf"/><stop offset=".35" stop-color="#ffb347"/><stop offset="1" stop-color="#ff7a18" stop-opacity="0"/></radialGradient></defs>
      <g class="g-o"><circle class="spin spin--slow" cx="200" cy="200" r="192" stroke="#ff7a18" stroke-width="2.5" stroke-dasharray="220 30 100 24 180 40"/></g>
      <g class="g-c">
        <circle class="spin spin--rev" cx="200" cy="200" r="168" stroke="#22d3ee" stroke-width="10" stroke-dasharray="3 4" opacity=".75"/>
        <circle class="spin spin--mid" cx="200" cy="200" r="150" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="120 18 40 18" opacity=".75"/>
        <circle cx="200" cy="200" r="128" stroke="#22d3ee" stroke-width="7" stroke-dasharray="1 7.04" opacity=".5"/>
      </g>
      <g class="g-o">
        <circle cx="200" cy="200" r="96" stroke="#ff7a18" stroke-width="3"/>
        <circle class="spin spin--fast" cx="200" cy="200" r="58" stroke="#ff7a18" stroke-width="2" stroke-dasharray="70 12"/>
        <path d="M200 4V100M200 300V396M4 200H100M300 200H396" stroke="#ff7a18" stroke-width="2"/>
      </g>
      <circle class="core" cx="200" cy="200" r="36" fill="url(#core)"/>
      <g font-family="Fira Code" font-size="8" letter-spacing="1" fill="#22d3ee"><text x="228" y="96">SUBSYSTEM // OK</text></g>
    </svg>
  </div>
  <div class="feed panel"><h2>Contact feed</h2><ol id="feed"></ol><p>Demo data · fictional organisation</p></div>
</div>
```

```css
.radar-wrap { position:relative; width:min(100%,480px); justify-self:center; }
.radar { position:relative; width:100%; aspect-ratio:1; }
.radar__sweep { position:absolute; inset:7%; border-radius:50%;
  background:conic-gradient(from 0deg,transparent 0deg,rgba(34,211,238,.24) 50deg,transparent 72deg); }
.radar .g-c { filter:drop-shadow(0 0 5px rgba(34,211,238,.85)); }
.radar .g-o { filter:drop-shadow(0 0 6px rgba(255,122,24,.95)); }
.radar .spin, .radar .core { transform-box:view-box; transform-origin:50% 50%; }
.spin--slow { animation:spin 60s linear infinite; } .spin--rev { animation:spin 40s linear infinite reverse; }
.spin--mid { animation:spin 24s linear infinite; }  .spin--fast { animation:spin 12s linear infinite reverse; }
.blip { position:absolute; width:12px; height:12px; margin:-6px 0 0 -6px; border-radius:50%; background:var(--sev);
  box-shadow:0 0 14px var(--sev); opacity:.12; transition:opacity 1.8s ease-out; }
.blip.hit { opacity:1; transition:none; transform:scale(1.35); }
.feed { position:absolute; right:-6%; bottom:-4%; width:min(300px,70%); padding:12px 14px; font:11px/1.5 var(--mono); }
@keyframes spin { to { transform:rotate(360deg); } }
```

```js
// contacts: { a: angle in degrees clockwise from top, r: 0..1, sev: 'crit'|'high'|'med'|'low', en: 'text' }
const PERIOD = 6000, LEAD = 55;              // bright band sits ~55° ahead of the rotation
let prevEdge = 0, visible = true;
new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(radar);
contacts.forEach(c => {                       // place blips
  const rad = c.a * Math.PI / 180;
  c.el = Object.assign(document.createElement('span'), { className: 'blip' });
  c.el.style.cssText = `left:${50 + Math.sin(rad) * c.r * 43}%;top:${50 - Math.cos(rad) * c.r * 43}%;--sev:${SEV[c.sev]}`;
  radar.appendChild(c.el);
});
function frame(t) {
  if (visible) {
    const angle = (t % PERIOD) / PERIOD * 360;
    sweep.style.transform = `rotate(${angle}deg)`;
    const edge = (angle + LEAD) % 360;
    contacts.forEach(c => {
      const passed = prevEdge <= edge ? c.a > prevEdge && c.a <= edge : c.a > prevEdge || c.a <= edge;
      if (!passed) return;
      c.el.classList.add('hit');
      requestAnimationFrame(() => requestAnimationFrame(() => c.el.classList.remove('hit')));  // flash, then fade
      logToFeed(c);                           // prepend <li><b>SEV</b> text</li>, keep 4, textContent only
    });
    prevEdge = edge;
  }
  requestAnimationFrame(frame);
}
if (!reduce) requestAnimationFrame(frame); else contacts.forEach(logToFeed);
```

## 5. Power-on reveal

```css
.rv { opacity:0; transform:translateY(14px); }
.rv.on { animation: power .7s steps(1) forwards, rise .7s ease-out forwards; }
@keyframes rise { to { transform:none; } }
@keyframes power { 0% { opacity:.2; } 12% { opacity:.9; } 20% { opacity:.3; } 32%, 100% { opacity:1; } }
```

Add `.on` with an IntersectionObserver (threshold .15), `animationDelay = index * 90ms` (max 5).

## 6. Typed terminal

```html
<div class="term panel" aria-live="polite">
  <div class="term__bar"><span>tool · demo</span><span id="termState">idle</span></div>
  <pre class="term__out" id="termOut"><span class="t">$</span> tool scan --demo <span class="caret"></span></pre>
</div>
```

```js
const TERM_OK = /^[A-Za-z0-9.@_\- ]{2,48}$/;  // validate; never put input into innerHTML
lines.forEach(([cls, text], i) => setTimeout(() => {
  const s = document.createElement('span'); if (cls) s.className = cls;  // t=cyan, k=white, w=orange, crit=red
  s.textContent = text + '\n'; out.insertBefore(s, caret);
}, reduce ? 0 : 260 * (i + 1)));
```

## 7. Explainable gauge

```html
<div class="gauge">
  <svg viewBox="0 0 120 120" style="transform:rotate(-90deg)">
    <circle cx="60" cy="60" r="52" stroke="rgba(34,211,238,.14)" stroke-width="8" fill="none"/>
    <circle class="v" id="gaugeArc" cx="60" cy="60" r="52" stroke="#ff7a18" stroke-width="8" fill="none"
            stroke-dasharray="326.7" stroke-dashoffset="326.7"/>
  </svg>
  <div class="gauge__val"><strong id="score">0</strong><span id="level">low</span></div>
</div>
<ul class="factors" id="factors"></ul>
<p class="src">function() · path/to/the/real/formula.py</p>
```

```js
arc.style.strokeDashoffset = 2 * Math.PI * 52 * (1 - score / 100);
arc.style.stroke = LEVEL_COLOR[level];       // 'var(--crit)' etc.
gauge.style.setProperty('--lvl', LEVEL_COLOR[level]);
```

Segmented buttons use `aria-pressed` and a per-button `--sel` colour (`style="--sel:var(--crit)"`).

## 8. Hash-chained evidence blocks

```js
async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function hashes(records) {           // each entry hashes the previous hash + its own record
  let prev = '0'.repeat(64); const out = [];
  for (const r of records) { prev = await sha256(prev + r); out.push(prev); }
  return out;
}
// verify: recompute, compare with the sealed list, add .good / .bad from the first mismatch on
```

```css
.chain { position:relative; display:grid; grid-template-columns:repeat(4,1fr); gap:26px; }
.chain::before { content:""; position:absolute; left:0; right:0; top:50%; height:2px; opacity:.6;
  background:repeating-linear-gradient(90deg,var(--c) 0 8px,transparent 8px 14px); }
.block { background:var(--panel-solid); }  /* solid so the dashed line hides behind it */
.block.good { border-color:var(--ok); }
.block.bad { border-color:var(--crit); box-shadow:inset 0 0 0 1px var(--crit); }
.block.bad .h { color:var(--crit); text-decoration:line-through; }
```

## 9. Screenshot console

Tab chips (`role="tab"`, selected = orange border/text and 8% orange fill, arrow keys move) above a chamfered
`figure.panel` with the image in a 1440/900 box and a moving cyan band:

```css
.screen__img { position:relative; overflow:hidden; aspect-ratio:1440/900; border:1px solid rgba(34,211,238,.18); }
.screen__img::after { content:""; position:absolute; left:0; right:0; top:-80px; height:80px; pointer-events:none;
  background:linear-gradient(180deg,transparent,rgba(34,211,238,.16),transparent); animation:scan 4s linear infinite; }
@keyframes scan { to { top:100%; } }
```

## 10. Warning panel

```html
<div class="warn panel" role="note">
  <strong>For authorised, defensive use only.</strong>
  <ul><li>Scope rule.</li><li>Legal note.</li><li>Audit status.</li></ul>
</div>
```

```css
.warn { padding:24px 26px; border-color:rgba(255,122,24,.45); border-left:3px solid var(--o); }
```

## 11. Language switch

English stays in the HTML. Elements carry `data-i18n="key"`; on first switch store the English `innerHTML` in
`data-en`, then swap from a `tr` dictionary (trusted, authored strings only). Lists written by JS (tabs, capability
tiles, feed lines) are kept per language in `i18n.js` and re-rendered on switch. Save the choice in `localStorage`
inside `try/catch`, default from `navigator.language`.
