# constellation-velvet-academy — components

Copy-ready parts of `example/`. Full versions: `example/assets/style.css`, `app.js`, `data.js`, `i18n.js`.

## 1. Tokens (two themes)

```css
:root { --radius: 24px; --radius-sm: 16px; --pill: 9999px; --max: 1280px;
  --font: "Inter", "Segoe UI", system-ui, sans-serif; --ease: cubic-bezier(.2,.8,.2,1); }
[data-theme="dark"]  { --bg:#000; --text:#fff; --text-2:#9a9a9a; --text-3:#bdbdbd; --line:rgba(255,255,255,.14);
  --surface:rgba(255,255,255,.05); --surface-2:rgba(255,255,255,.08); --sheet:#0a0a0a; --thumb:#0c0c0c;
  --btn:#8052ff; --btn-hover:#9070ff; --label:#ffb829; --accent:#8052ff; --track:rgba(255,255,255,.12);
  --chip:rgba(255,255,255,.05); --chip-hover:rgba(255,255,255,.09); --chip-active:rgba(128,82,255,.2);
  --danger:#ff6b6b; --success:#3ddc97; --overlay:rgba(0,0,0,.76); --toast:#111; }
[data-theme="light"] { --bg:#fff; --text:#0a0a0a; --text-2:#5f5f5f; --text-3:#3a3a3a; --line:rgba(0,0,0,.14);
  --surface:rgba(0,0,0,.04); --surface-2:rgba(0,0,0,.07); --sheet:#fff; --thumb:#f2f2f2;
  --btn:#6d3bf5; --btn-hover:#5b2ee0; --label:#8a5a00; --accent:#6d3bf5; --track:rgba(0,0,0,.12);
  --chip:rgba(0,0,0,.05); --chip-hover:rgba(0,0,0,.09); --chip-active:rgba(109,59,245,.12);
  --danger:#c62828; --success:#0f7a52; --overlay:rgba(20,20,20,.34); --toast:#fff; }
body { font: 200 18px/1.5 var(--font); background: var(--bg); color: var(--text); overflow-x: clip; }
```

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600;700&display=swap" rel="stylesheet">
```

## 2. Type and buttons

```css
.eyebrow { font-size: 12px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: var(--label); }
h1 { font-weight: 400; font-size: clamp(40px, 5.4vw, 72px); line-height: .98; letter-spacing: -.045em; }
h1 span { display: block; } h1 .amber { color: var(--label); }
.btn { border-radius: var(--pill); padding: 14px 24px; font: 600 14px/1 var(--font); letter-spacing: .05em; text-transform: uppercase; border: 0; }
.btn-primary { background: var(--btn); color: #fff; }
.btn-ghost { background: none; padding: 6px 0; text-transform: none; text-decoration: underline; text-underline-offset: 4px; }
.stat b { font-size: 34px; font-weight: 400; letter-spacing: -.035em; }
.stat span { font-size: 11px; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: var(--text-2); }
```

## 3. Constellation (canvas)

```js
function drawTriangle(ctx, x, y, s, rot, color, filled) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
  ctx.moveTo(0, -s); ctx.lineTo(s * .87, s * .5); ctx.lineTo(-s * .87, s * .5); ctx.closePath();
  if (filled) { ctx.fillStyle = color; ctx.fill(); } else { ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.restore();
}
// points on a Fibonacci sphere with a little jitter
const pts = Array.from({ length: N }, (_, i) => {
  const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996 + Math.random() * .3, k = .82 + Math.random() * .22;
  return { x: Math.cos(th) * r * k, y: y * k, z: Math.sin(th) * r * k, c: cols[i % cols.length], f: Math.random() > .55, rot: Math.random() * 6, ox: 0, oy: 0 };
});
// per frame: rotate around Y, tilt, perspective, push away from the pointer, draw by depth
const ang = t * .12, ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(-.35), st = Math.sin(-.35);
for (const p of pts) {
  const x1 = p.x * ca + p.z * sa, z1 = -p.x * sa + p.z * ca, y2 = p.y * ct - z1 * st, z2 = p.y * st + z1 * ct;
  const persp = 1 / (1.9 - z2 * .6);
  let sx = w / 2 + x1 * R * persp * 1.5, sy = h / 2 + y2 * R * persp * 1.5;
  const dx = sx + p.ox - mx, dy = sy + p.oy - my, d = Math.hypot(dx, dy);
  if (d < 90) { const f = (90 - d) / 90 * 6; p.ox += dx / (d || 1) * f; p.oy += dy / (d || 1) * f; }
  p.ox *= .92; p.oy *= .92;
  ctx.globalAlpha = Math.max(.12, Math.min(1, .25 + (z2 + 1) * .4));
  drawTriangle(ctx, sx + p.ox, sy + p.oy, 1 + (z2 + 1) * 1.3, p.rot + t * .3, p.c, p.f);
}
```

Palette — dark: `#8052ff #ffb829 #3dbd9c #c084fc #7da2ff #f472b6`; light: `#6d3bf5 #b8790a #0f7a52 #9333ea #2563eb #db2777`.

## 4. Course card

```html
<article class="card">
  <div class="thumb" style="--c:#8052ff">
    <canvas aria-hidden="true"></canvas>               <!-- 16 seeded triangles -->
    <div class="thumb-art"><svg viewBox="0 0 48 48">…</svg></div>
    <span class="thumb-xp">+100 XP</span>
  </div>
  <div class="card-body">
    <div class="card-top"><span class="cat"><i style="background:#8052ff"></i>AI Basics</span><span class="lvl lvl-beginner">Beginner</span></div>
    <h3><button class="card-open" type="button">How Language Models Write</button></h3>
    <p class="summary">…</p>
    <div class="card-foot"><span class="meta">⏱ 12 min</span><button class="done-toggle" type="button">✓ Complete</button></div>
  </div>
</article>
```

```css
.thumb { position: relative; height: 156px; border-radius: 24px; overflow: hidden; background: var(--thumb); transition: transform .35s var(--ease); }
.thumb::before { content: ""; position: absolute; inset: 0; background: var(--c); opacity: .07; }
.card:hover .thumb { transform: translateY(-4px); } .card:hover .thumb::before { opacity: .12; }
.thumb-art { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 74px; color: var(--c); }
.card-open::after { content: ""; position: absolute; inset: 0; z-index: 2; }   /* whole card is clickable */
.done-toggle { position: relative; z-index: 3; }                                  /* …but the toggle stays on top */
```

```js
// same triangles every time for a course
function seeded(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const rnd = seeded([...course.id].reduce((a, ch) => a + ch.charCodeAt(0) * 31, 7));
```

## 5. Filter chips

```html
<div class="filter-group"><span class="filter-label">Topic</span>
  <div class="chips"><button class="chip" aria-pressed="true">All <span class="n">10</span></button>
    <button class="chip" aria-pressed="false"><i style="background:#3dbd9c"></i>Prompting <span class="n">2</span></button></div></div>
```

```css
.chip { display: inline-flex; align-items: center; gap: 7px; background: var(--chip); border: 0; border-radius: 9999px; padding: 8px 15px; font: 400 13px var(--font); color: var(--text-2); }
.chip[aria-pressed="true"] { background: var(--chip-active); color: var(--text); }
.chip[aria-pressed="true"] .n { color: var(--label); }
#search { background: transparent; border: 0; border-bottom: 1px solid var(--line); font: 300 16px var(--font); padding: 12px 34px 12px 26px; }
```

## 6. Progress and badges

```css
.bar { height: 2px; background: var(--track); } .bar i { display: block; height: 100%; background: var(--accent); transition: width .6s var(--ease); }
.badge { width: 42px; height: 42px; border-radius: 14px; border: 1px solid var(--line-strong); opacity: .35; }
.badge.earned { opacity: 1; color: var(--label); border-color: transparent; background: var(--surface-2); }
.badge .tip { display: none; position: absolute; bottom: calc(100% + 8px); }     /* display:none, not opacity, or phones scroll sideways */
.badge:hover .tip, .badge:focus-visible .tip { display: block; }
```

```js
const levelOf = (xp) => Math.floor(xp / 250) + 1;
const earned = BADGES.filter((b) => ({ first: done >= 1, quiz: quizzes >= 1, perfect: anyPerfect, three: done >= 3,
  half: done >= total / 2, all: done === total, theme: themesTried >= 2, streak: days >= 2 })[b]);
```

## 7. Immutable state

```js
const fresh = () => ({ name: '', lang: 'en', theme: 'dark', done: [], quiz: {}, xp: 0, themes: ['dark'], days: [] });
let state = (() => { try { return { ...fresh(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return fresh(); } })();
const set = (patch) => { state = { ...state, ...patch }; try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} render(); };
// complete:   set({ done: [...state.done, id], xp: state.xp + course.xp })
// quiz score: set({ quiz: { ...state.quiz, [id]: Math.max(prev ?? 0, ratio) }, xp: state.xp + bonus })
```

## 8. Sheet dialog and quiz

```css
dialog { border: 0; padding: 0; background: transparent; width: min(760px, calc(100vw - 32px)); }
dialog::backdrop { background: var(--overlay); backdrop-filter: blur(8px); }
.sheet { background: var(--sheet); border-radius: 24px; outline: 1px solid var(--line); max-height: calc(100vh - 40px); overflow: auto; }
.sheet-foot { position: sticky; bottom: 0; background: var(--sheet); border-top: 1px solid var(--line); }
.option { display: flex; gap: 13px; background: var(--chip); border-radius: 16px; padding: 14px 16px; }
.option.correct { background: var(--success-soft); } .option.wrong { background: var(--danger-soft); }
.option .key { width: 24px; height: 24px; border-radius: 50%; }                  /* A / B / C */
```

```js
// data keeps the right answer at index c; shuffle for display
const opts = shuffle(q.a.map((label, i) => ({ label, ok: i === q.c })));
button.addEventListener('click', () => {
  all.forEach((x, n) => { x.disabled = true; if (opts[n].ok) x.classList.add('correct'); });
  if (!opt.ok) button.classList.add('wrong');
  feedback.textContent = `${opt.ok ? t.correct : t.wrong} ${q.why}`; next.disabled = false; next.focus();
});
```

## 9. Data shape (`data.js`)

```js
window.ACADEMY = {
  CATEGORIES: { basics: { color: '#8052ff', light: '#6d3bf5', en: 'AI Basics', tr: 'YZ Temelleri' } /* … */ },
  COURSES: [{ id: 'how-llms-work', cat: 'basics', level: 'beginner', min: 12, xp: 100, icon: 'spark',
    en: { title, summary, chapters: [[heading, text]], case, quiz: [{ q, a: [right, wrong, wrong], c: 0, why }] },
    tr: { /* same keys */ } }],
  BADGES: ['first', 'quiz', 'perfect', 'three', 'half', 'all', 'theme', 'streak']
};
```
