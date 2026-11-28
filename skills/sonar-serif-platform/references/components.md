# sonar-serif-platform — components

Copy-ready parts of `example/`. The full, working versions are in `example/assets/style.css`, `app.js`,
`sound.js` and `i18n.js`.

## 1. Tokens (replace with the product's UI tokens)

```css
:root {
  --bg: #080d17; --bg-2: #0c1420; --bg-3: #101a29;
  --card: rgba(16, 26, 41, .72); --card-solid: #101a29;
  --line: rgba(41, 61, 80, .75); --line-2: rgba(80, 112, 138, .55);
  --tx: #dceaf4; --mu: #92a9bd; --dim: rgba(146, 169, 189, .62);
  --teal: #26f5d2; --teal-dim: rgba(38, 245, 210, .13);    /* product accent */
  --ember: #f5e642; --ember-2: #f8ee8a;                    /* echo / contact colour */
  --paper: #e6eef3; --paper-ink: #15293c; --paper-mu: #51687b; /* product light theme */
  --r-lg: 16px; --r-md: 13px; --r-sm: 8px; --wrap: 1120px; --bar: 64px;
  --serif: "Newsreader", Georgia, serif;
  --sans: "Geist", system-ui, sans-serif;
  --mono: "Geist Mono", ui-monospace, monospace;
}
```

```html
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Newsreader:opsz,wght@6..72,500;6..72,600&display=swap" rel="stylesheet">
```

## 2. Light streaks, rings, grain

```html
<section class="hero">
  <div class="glow" aria-hidden="true"><i class="g1"></i><i class="g2"></i><i class="g3"></i><i class="g4"></i></div>
  <svg class="sonar" viewBox="0 0 1200 1200" aria-hidden="true">
    <g fill="none" stroke="rgba(146,169,189,.32)">
      <circle cx="600" cy="600" r="560"/>
      <ellipse cx="600" cy="600" rx="560" ry="190" stroke-dasharray="3 7"/>
      <ellipse cx="600" cy="600" rx="190" ry="560" stroke-dasharray="3 7"/>
    </g>
  </svg>
  <div class="shimmer" aria-hidden="true"></div>
  <div class="pings" id="pings" aria-hidden="true"></div>
  …
</section>
```

```css
.hero { position: relative; isolation: isolate; overflow: hidden; }
.glow { position: absolute; inset: -10% -10% 0; z-index: -2; pointer-events: none; }
.glow i { position: absolute; border-radius: 50%; filter: blur(56px); mix-blend-mode: screen; }
.glow .g1 { width: 46vw; height: 9vw; left: 8%; top: 18%; transform: rotate(-8deg);
  background: radial-gradient(closest-side, #35e6cb, rgba(20,160,170,.45) 55%, transparent);
  animation: drift1 18s ease-in-out infinite alternate; }
@keyframes drift1 { to { transform: translate(4vw, 2vw) rotate(-4deg) scaleX(1.12); } }
.sonar { position: absolute; right: -14vw; top: -6vw; width: 78vw; z-index: -1; opacity: .5; }
.sonar g { transform-origin: 600px 600px; animation: spin 140s linear infinite; }
body::after { /* grain */ content: ""; position: fixed; inset: 0; pointer-events: none; opacity: .06; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
```

## 3. Pills and chips

```css
.pill { display: inline-flex; align-items: center; gap: 8px; height: 34px; padding: 0 15px; border-radius: 999px;
  font: 500 14px/1 var(--sans); text-decoration: none; border: 1px solid var(--line-2); color: var(--tx); }
.pill.solid { background: var(--tx); color: var(--paper-ink); border-color: var(--tx); }
.pill.lg { height: 40px; padding: 0 18px; font-size: 15px; }
.chip { height: 20px; padding: 0 7px; border-radius: 5px; font: 500 10.5px/1 var(--mono); text-transform: uppercase;
  background: rgba(220,234,244,.08); color: var(--mu); display: inline-flex; align-items: center; }
```

## 4. Stage: request panel + cited answer

```html
<div class="stage" role="group" aria-label="Example question and cited answer">
  <div class="req">
    <div class="req-head"><span class="t">Your evidence</span>
      <div role="tablist" id="reqTabs">
        <button class="tab" role="tab" id="tab-a" aria-selected="true" aria-controls="reqCode" data-src="a">Skill</button>
        <button class="tab" role="tab" id="tab-b" aria-selected="false" aria-controls="reqCode" data-src="b" tabindex="-1">Input</button>
      </div>
      <button class="copy" id="copyBtn" aria-label="Copy example">…</button>
    </div>
    <pre class="code" id="reqCode" role="tabpanel" aria-labelledby="tab-a" tabindex="0"></pre>
  </div>
  <article class="answer" aria-live="polite">
    <div class="answer-head"><span class="dot"></span>Answer<span class="chip">synthetic case</span></div>
    <p id="answerText"></p>
    <div class="sources"><span class="chip">file-1.eml</span><span class="chip">+3</span></div>
    <div class="answer-foot"><span>4 citations · 6 files</span><span>demo · nothing is sent</span></div>
  </article>
</div>
```

```css
.stage { position: relative; height: 470px; }
.req { position: absolute; right: 0; top: 0; width: 88%; border-radius: 16px; background: rgba(16,26,41,.78);
  border: 1px solid var(--line); box-shadow: 0 30px 80px rgba(0,0,0,.45); }
.answer { position: absolute; left: 0; bottom: 0; width: 78%; background: var(--paper); color: var(--paper-ink);
  border-radius: 16px; padding: 22px 24px 18px; box-shadow: 0 40px 90px rgba(0,0,0,.55); }
pre.code { counter-reset: ln; } pre.code .ln { display: block; padding-left: 28px; position: relative; }
pre.code .ln::before { counter-increment: ln; content: counter(ln); position: absolute; left: 0; color: rgba(220,234,244,.22); }
.cite { display: inline-grid; place-items: center; min-width: 17px; height: 17px; border-radius: 5px; border: 0;
  font: 500 10px var(--mono); background: rgba(21,41,60,.09); position: relative; }
.cite .tip { position: absolute; left: 50%; bottom: calc(100% + 8px); transform: translateX(-50%); opacity: 0; … }
.cite:hover .tip, .cite:focus-visible .tip { opacity: 1; }
```

```js
// answer = ['text ', 1, '. more text ', 2, '.'] ; numbers become citation buttons
async function typeAnswer(parts, cites, el) {
  el.textContent = '';
  for (const part of parts) {
    if (typeof part === 'number') {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'cite'; b.textContent = part;
      const tip = document.createElement('span'); tip.className = 'tip'; tip.textContent = cites[part];
      b.append(tip); b.setAttribute('aria-label', `Evidence ${part}: ${cites[part]}`); el.append(b); continue;
    }
    const node = document.createTextNode(''); el.append(node);
    for (let i = 0; i < part.length; i += 2) { node.textContent = part.slice(0, i + 2); await wait(16); }
  }
}
```

## 5. Sonar ping and contacts

```css
.ring { position: absolute; width: 0; height: 0; transform: translate(-50%, -50%); border-radius: 50%;
  border: 1px solid rgba(38,245,210,.55); animation: ring 4.2s cubic-bezier(.2,.6,.3,1) forwards; }
@keyframes ring { to { width: var(--d); height: var(--d); opacity: 0; } } /* grow the box, not scale(): keeps 1px */
.blip { position: absolute; display: flex; gap: 7px; font: 400 10.5px var(--mono); color: var(--ember-2); opacity: 0; }
.blip::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: var(--ember);
  box-shadow: 0 0 0 4px rgba(245,230,66,.18), 0 0 18px var(--ember); }
.blip.on { opacity: .95; } .blip.fade { opacity: 0; transition: opacity 2.4s; }
```

```js
function ping() {
  const c = center();                                    // centre of the rings, relative to the hero
  const maxR = Math.hypot(c.w, c.h), dur = 4200;
  ring(c.x, c.y, maxR * 2, dur);                         // sets --d and removes the node after dur
  sound.ping({ pan: (c.x / innerWidth) * 2 - 1 });
  blips.forEach((b) => setTimeout(() => {                // ease-out: ~55% of the time covers the radius
    b.el.classList.add('on'); sound.echo({ pan: (b.px / innerWidth) * 2 - 1 });
    setTimeout(() => { b.el.classList.replace('on', 'fade'); }, 1800);
  }, Math.min(1, b.dist / maxR) * dur * .55));
}
```

## 6. Depth sounder

```html
<div class="sounder" role="img" aria-label="A ping travels down through the layers and returns echoes">
  <div class="beam" id="beam"></div>
  <div class="layers" id="layers"></div>   <!-- built from data: [label, depth note, finding, log text] -->
</div>
<ol class="echoes" id="echoes" aria-live="polite"></ol>
```

```css
.sounder { position: relative; height: 520px; border-radius: 16px; overflow: hidden; border: 1px solid var(--line);
  background: radial-gradient(ellipse at 50% -10%, rgba(38,245,210,.12), transparent 55%),
              linear-gradient(180deg, #0f1b2b, #0b1422 35%, #060a12); }
.layers { position: absolute; inset: 0; display: grid; grid-template-rows: repeat(6, 1fr); }
.layer { position: relative; border-top: 1px dashed rgba(146,169,189,.1); padding: 12px 16px; }
.beam { position: absolute; left: 34%; top: 0; width: 2px; height: 0; background: linear-gradient(transparent, var(--teal)); }
.beam::after { content: ""; position: absolute; left: 50%; bottom: -1px; width: 220px; height: 60px; transform: translateX(-50%);
  border-bottom: 1.5px solid rgba(38,245,210,.7); border-radius: 0 0 50% 50%; }   /* the wavefront */
.beam.go { animation: sound 4.6s cubic-bezier(.45,.1,.55,.9) forwards; }
@keyframes sound { 92% { height: 100%; opacity: 1; } 100% { height: 100%; opacity: 0; } }
.layer .hit { position: absolute; top: 50%; left: calc(34% - 5px); opacity: 0; transition: opacity .4s; }
.layer .hit.on { opacity: 1; }
.layer .hit.on::after { /* ripple */ animation: echoRing 1.4s ease-out 2; }
```

```js
async function sounding() {
  beam.classList.remove('go'); void beam.offsetWidth; beam.classList.add('go');
  sound.ping({ freq: 980, decay: 2.2 });
  for (let i = 0; i < hits.length; i++) {
    await wait(i ? 720 : 420);
    hits[i].classList.add('on'); addEcho(i);
    sound.echo({ freq: 1100 - i * 90, gain: .14 - i * .012, cutoff: 2200 - i * 260 });
  }
}
```

## 7. Sound toggle

```html
<button class="sound-btn" id="soundBtn" type="button" aria-pressed="false" aria-label="Sonar sound: off">
  <svg viewBox="0 0 24 24" …><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path class="w1" …/><path class="w2" …/><path class="x" …/></svg>
</button>
```

`assets/sound.js` exposes `Sonar.set(on)`, `Sonar.ping(opts)`, `Sonar.echo(opts)`, `Sonar.click(pan)`; options are
`freq`, `drop`, `gain`, `decay`, `pan`, `cutoff`, `delay`, `send`. Calls do nothing while sound is off.

## 8. Sticky sub-nav with scroll-spy

```js
const spy = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) links.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${e.target.id}`)));
}), { rootMargin: '-35% 0px -55% 0px' });
document.querySelectorAll('.spy').forEach((s) => spy.observe(s));
```

## 9. Feature card

```html
<article class="feat spy" id="email">
  <div>
    <h3><svg class="ico">…</svg>E-mail analysis</h3>
    <p class="sub">Every message, read bottom-up and never executed.</p>
    <p class="note">Received chain, SPF/DKIM/DMARC, look-alike domains, URLs, attachments.</p>
    <a class="pill" href="…">E-mail forensics</a>
  </div>
  <div class="panel">… live demo … <span class="cap">synthetic case</span></div>
</article>
```

```css
.feat { display: grid; grid-template-columns: .85fr 1.15fr; gap: 32px; align-items: center;
  background: var(--card); border-radius: 16px; padding: 32px; margin-top: 20px; }
.feat .sub { font: 500 21px/1.35 var(--sans); color: var(--mu); }
.panel { background: var(--bg-2); border-radius: 8px; min-height: 260px; padding: 26px; position: relative; }
```

## 10. Marquee and FAQ

```css
.track { display: flex; gap: 20px; width: max-content; animation: slide 70s linear infinite; }
.track.rev { animation-direction: reverse; animation-duration: 85s; }
.marquee:hover .track { animation-play-state: paused; }
@keyframes slide { to { transform: translateX(-50%); } }   /* the list is rendered twice; copies are aria-hidden */
.shot img { height: auto; aspect-ratio: 800 / 506; object-fit: cover; }  /* height:auto beats the height attribute */
.faq summary::after { /* plus → cross */ background: linear-gradient(var(--mu),var(--mu)) center/12px 1.5px no-repeat,
  linear-gradient(var(--mu),var(--mu)) center/1.5px 12px no-repeat; transition: transform .25s; }
.faq details[open] summary::after { transform: rotate(45deg); }
```
