# Components

Copy-ready building blocks for the fluid ink launch page. Every snippet comes from the working reference in
`../example/index.html`; open it for the full content and responsive rules.

The two WebGL effects (fluid cursor, snow globe) are **React Bits** components under MIT + Commons Clause, so their
code is not reproduced here. Install them for your project from [reactbits.dev](https://reactbits.dev)
(*Splash Cursor* and *Snow Globe*); §6 shows how this page wires them up.

## Contents

1. [Tokens and fonts](#1-tokens-and-fonts)
2. [Floating nav and pills](#2-floating-nav-and-pills)
3. [Hero](#3-hero)
4. [Hashtags](#4-hashtags)
5. [Pinned steps](#5-pinned-steps)
6. [Fluid cursor, snow globe and sound](#6-fluid-cursor-snow-globe-and-sound)
7. [GSAP motion](#7-gsap-motion)
8. [Feature cards, stats panel, downloads, GitHub links](#8-feature-cards-stats-panel-downloads-github-links)

---

## 1. Tokens and fonts

```html
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
```

```css
:root{
  --ink:#0e100f; --ink-2:#191c1a; --ink-3:#2a2e2b; --paper:#fffce1; --muted:#a5a28f;
  --green:#0ae448; --lilac:#9d95ff; --orange:#ff8709; --pink:#fec5fb; --sky:#00bae2; --lime:#abff84;
  --radius:22px;
  --display:"Bricolage Grotesque",system-ui,sans-serif;
  --mono:"JetBrains Mono",ui-monospace,monospace;
}
html{background:var(--ink);color:var(--paper);scroll-behavior:smooth}
body{margin:0;font:400 18px/1.55 var(--display);overflow-x:hidden}
:focus-visible{outline:3px solid var(--green);outline-offset:3px;border-radius:6px}
.mono{font-family:var(--mono);font-size:13px;letter-spacing:.04em;text-transform:uppercase}
h2{font-size:clamp(44px,7vw,108px);line-height:.92;letter-spacing:-.04em;font-weight:800;margin:0 0 28px}
h2 .hl{color:var(--lilac)}
```

## 2. Floating nav and pills

```html
<header class="nav"><div class="wrap bar">
  <a class="brand" href="#top" aria-label="Product home"><img src="icon.svg" alt=""><span class="name">PRODUCT</span></a>
  <nav class="links" aria-label="Sections"><a href="#how">How</a><a href="#features">Features</a><a href="#download">Download</a></nav>
  <button class="icon-btn" id="sound" type="button" aria-pressed="true" aria-label="Splash sound on">…</button>
  <a class="icon-btn" href="https://github.com/…" aria-label="Source code">…</a>
</div></header>
```

```css
header.nav{position:fixed;top:14px;left:0;right:0;z-index:60;pointer-events:none}
.nav .bar{pointer-events:auto;display:flex;align-items:center;gap:14px;padding:8px 10px 8px 14px;border-radius:99px;
  background:rgba(14,16,15,.72);backdrop-filter:blur(14px);border:1px solid rgba(255,252,225,.1)}
.pill{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:99px;font:600 13px/1 var(--mono);
  letter-spacing:.05em;text-transform:uppercase;color:var(--ink);background:var(--orange);white-space:nowrap}
.pill.green{background:var(--green)} .pill.lilac{background:var(--lilac)} /* …pink, sky, lime */
.pill .dot{width:8px;height:8px;border-radius:50%;background:currentColor;animation:blink 1.4s steps(2) infinite}
@keyframes blink{50%{opacity:.2}}
@media (max-width:900px){.nav .links{display:none}.nav .bar #sound{margin-left:auto}.nav .bar{gap:8px}}
```

## 3. Hero

```html
<div class="wrap hero" id="top">
  <div>
    <span class="pill green">v0.1.0 · free &amp; open source</span>
    <h1 id="headline"><span class="row">Your AI,</span><span class="row">wherever</span><span class="row"><em>you go.</em></span></h1>
    <p class="lede">One sentence that says what it is and what you don't need.</p>
    <div class="cta"><a class="btn primary" href="#download">Get it</a><a class="btn ghost" href="#how">See how it works</a></div>
  </div>
  <div>
    <div class="globe" id="globe" role="img" aria-label="A glass snow globe with the product icon inside. Click or drag it to shake the snow."></div>
    <p class="globe-hint mono">Click or drag the globe to shake it</p>
  </div>
</div>
```

```css
.hero{min-height:100svh;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:24px;padding-top:110px}
.hero h1{font-size:clamp(56px,9.2vw,148px);line-height:.88;letter-spacing:-.045em;font-weight:800;margin:22px 0 26px}
.hero h1 .row{display:block;overflow:hidden;padding-bottom:.06em}   /* the mask for the line rise */
.hero h1 em{font-style:normal;color:var(--green)}
.globe{aspect-ratio:1;width:100%;max-width:620px;justify-self:center}
.btn{display:inline-flex;align-items:center;gap:10px;padding:16px 26px;border-radius:99px;font-weight:800;font-size:18px;
  text-decoration:none;border:2px solid transparent;transition:transform .2s}
.btn:hover{transform:translateY(-2px)} .btn.primary{background:var(--green);color:var(--ink)}
.btn.ghost{border-color:rgba(255,252,225,.35)}
@media (max-width:900px){.hero{grid-template-columns:1fr}.globe{max-width:440px}}
```

## 4. Hashtags

```html
<div class="wrap tags" id="tags"><ul aria-label="In short">
  <li class="t-green">#offline</li><li class="t-lilac">#no-install</li><li class="t-orange">#no-account</li>
  <li class="t-pink">#windows</li><li class="t-sky">#macos</li><li class="t-lime">#linux</li>
  <li class="t-outline">#x64</li><!-- ... -->
</ul></div>
```

```css
.tags{border-block:1px solid var(--ink-3);padding:44px 0}
.tags ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:12px 14px}
.tags li{padding:.2em .62em .26em;border-radius:99px;font-size:clamp(22px,3.1vw,44px);font-weight:800;letter-spacing:-.03em;
  line-height:1.1;color:var(--ink);transition:transform .25s cubic-bezier(.3,1.6,.5,1)}
.tags li:nth-child(odd){transform:rotate(-2deg)} .tags li:nth-child(3n){transform:rotate(2.5deg)}
.tags li:hover{transform:rotate(0) scale(1.08)}
.t-green{background:var(--green)} .t-lilac{background:var(--lilac)} .t-orange{background:var(--orange)}
.t-pink{background:var(--pink)} .t-sky{background:var(--sky)} .t-lime{background:var(--lime)}
.tags li.t-outline{color:var(--paper);box-shadow:inset 0 0 0 2px rgba(255,252,225,.45)}
```

## 5. Pinned steps

```html
<section class="steps" id="how"><div class="pin">
  <div class="wrap head"><span class="eyebrow mono">Kicker</span><h2>Four steps. <span class="hl">One stick.</span></h2></div>
  <div class="rail" id="rail">
    <article class="step"><span class="num">01</span><h3>Pick</h3><p>…</p></article>
    <!-- 02–04 -->
  </div>
</div></section>
```

```css
.steps .pin{height:100svh;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.steps .rail{display:flex;gap:28px;width:max-content;padding-left:max(24px,calc((100vw - 1240px)/2));padding-right:10vw}
.step{width:min(560px,82vw);min-height:380px;border-radius:var(--radius);padding:36px;color:var(--ink);display:flex;flex-direction:column}
.step:nth-child(1){background:var(--green)} .step:nth-child(2){background:var(--lilac)}
.step:nth-child(3){background:var(--orange)} .step:nth-child(4){background:var(--pink)}
.step .num{font:800 120px/.8 var(--display);letter-spacing:-.06em}
.step h3{font-size:40px;line-height:1;letter-spacing:-.03em;margin:auto 0 12px}
@media (max-width:900px){.steps .pin{height:auto;padding:90px 0}.steps .rail{flex-direction:column;width:auto;padding:0 24px}.step{width:100%;min-height:0}}
```

## 6. Fluid cursor, snow globe and sound

The page uses vanilla ports exposed as `window.StowawayFX.SplashCursor(options)` and
`window.StowawayFX.SnowGlobe(host, options)`. With the React versions from reactbits.dev the props are the same:
`<SplashCursor rainbow size={1} force={1} swirl={3} trail={1} clickSplash />` and `<SnowGlobe image={…} />`.
This page adds two callbacks, `onSplash` and `onShake`, to play the sound.

```css
.splash-cursor{position:fixed;inset:0;pointer-events:none}
.splash-cursor__canvas{width:100%;height:100%;display:block}
.snow-globe{position:relative}
.snow-globe__canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.globe-fallback{position:absolute;inset:12%;border-radius:50%;
  background:url(icon.svg) center/70% no-repeat,radial-gradient(circle at 40% 30%,#1f3b55,#070d16)}
```

```js
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sound: decode once, vary the pitch, remember mute.
const soundBtn = document.getElementById('sound');
let soundOn = localStorage.getItem('site-sound') !== 'off';
let ctx = null, buffer = null, loading = null;
const loadSound = () => loading || (loading = (ctx = new AudioContext(),
  fetch('dew.mp3').then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).then(d => (buffer = d)).catch(() => null)));
const fallback = new Audio('dew.mp3');
const drop = () => {
  if (!soundOn) return;
  loadSound();
  if (ctx && buffer) {
    if (ctx.state === 'suspended') ctx.resume();
    const src = ctx.createBufferSource(), gain = ctx.createGain();
    src.buffer = buffer; src.playbackRate.value = 0.85 + Math.random() * 0.35; gain.gain.value = 0.55;
    src.connect(gain).connect(ctx.destination); src.start();
  } else { const a = fallback.cloneNode(); a.volume = 0.55; a.play().catch(() => {}); }
};
soundBtn.addEventListener('click', () => {
  soundOn = !soundOn; localStorage.setItem('site-sound', soundOn ? 'on' : 'off');
  soundBtn.setAttribute('aria-pressed', String(soundOn));
  soundBtn.setAttribute('aria-label', soundOn ? 'Splash sound on' : 'Splash sound off');
});

// Fluid ink above the page, never with reduced motion.
if (!reduced) SplashCursor({ rainbow: true, size: 1, force: 1, swirl: 3, trail: 1, clickSplash: true, zIndex: 55, onSplash: drop });
else addEventListener('pointerdown', drop);

// Snow globe: draw the icon on a dark square canvas (same origin, no CORS) and pass the canvas.
const host = document.getElementById('globe');
const art = new Image();
art.onload = () => {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const g = c.getContext('2d'); g.fillStyle = '#050a12'; g.fillRect(0, 0, 1024, 1024); g.drawImage(art, 0, 0, 1024, 1024);
  const globe = SnowGlobe(host, { image: c, size: 0.8, snowCount: reduced ? 4000 : 9000, intro: !reduced, onShake: drop });
  if (!globe) host.insertAdjacentHTML('beforeend', '<div class="globe-fallback"></div>');
};
art.src = 'icon.svg';
```

## 7. GSAP motion

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"></script>
```

```js
if (window.gsap && !reduced) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('#headline .row', { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: 0.09, delay: 0.1 });
  gsap.from('.hero .lede, .hero .cta, .hero .pill', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.45 });
  gsap.from('#globe', { scale: 0.85, opacity: 0, duration: 1.4, ease: 'expo.out', delay: 0.2 });

  // Hashtags pop in; clearProps hands the tilt back to CSS.
  gsap.from('#tags li', { y: 40, scale: 0.6, opacity: 0, duration: 0.7, ease: 'back.out(2.2)',
    stagger: { each: 0.045, from: 'random' }, clearProps: 'transform,opacity',
    scrollTrigger: { trigger: '#tags', start: 'top 90%' } });

  // Pinned horizontal rail, desktop only.
  gsap.matchMedia().add('(min-width: 901px)', () => {
    const rail = document.getElementById('rail');
    const distance = () => rail.scrollWidth - innerWidth;
    gsap.to(rail, { x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: '.steps .pin', pin: true, scrub: 0.6, end: () => '+=' + distance(), invalidateOnRefresh: true } });
  });

  gsap.utils.toArray('.reveal').forEach(el => gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%' } }));
  gsap.utils.toArray('section h2').forEach(h => gsap.from(h, { y: 80, opacity: 0, duration: 1.1, ease: 'expo.out',
    scrollTrigger: { trigger: h, start: 'top 85%' } }));

  // Counters.
  gsap.utils.toArray('.count').forEach(el => { const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.to, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' },
      onUpdate: () => (el.textContent = Math.round(o.v)) }); });

  // The cream panel rounds in.
  gsap.from('.numbers', { borderRadius: 160, scale: 0.94,
    scrollTrigger: { trigger: '.numbers', start: 'top bottom', end: 'top 30%', scrub: true } });
}
```

Because every animation is a `from` started by JS, the content is fully visible when GSAP, JS or motion is off.

## 8. Feature cards, stats panel, downloads, GitHub links

```html
<article class="card wide reveal">
  <span class="pill green">Agent mode</span>
  <h3>Give it a task, keep the last word.</h3>
  <p>…</p>
  <div class="glow" style="background:var(--green)"></div>
</article>

<section class="numbers"><div class="wrap">
  <h2>Test <span class="hl">results.</span></h2>
  <div class="stats">
    <div class="stat"><b><span class="count" data-to="115">115</span><small>s</small></b><span>what was measured</span></div>
  </div>
  <p class="footnote">Hardware, date and setup of the measurement.</p>
</div></section>
```

```css
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:56px}
.card{background:var(--ink-2);border:1px solid var(--ink-3);border-radius:var(--radius);padding:30px;position:relative;
  overflow:hidden;min-height:290px;display:flex;flex-direction:column}
.card.wide{grid-column:span 2}
.card .glow{position:absolute;width:240px;height:240px;border-radius:50%;right:-90px;bottom:-110px;filter:blur(40px);opacity:.35}
.numbers{background:var(--paper);color:var(--ink);border-radius:40px;margin:0 12px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);margin-top:60px;border-top:2px solid var(--ink)}
.stat{padding:28px 18px 10px 0;border-right:2px solid var(--ink)} .stat:last-child{border-right:0}
.stat:not(:first-child){padding-left:22px}
.stat b{display:block;font-size:clamp(54px,7vw,112px);line-height:.9;letter-spacing:-.05em;font-weight:800}
.stat b small{font-size:.4em;margin-left:4px}
.stat > span{display:block;margin-top:14px;font-size:16px;max-width:16em}  /* `>` so it doesn't hit .count */
.dl{display:grid;grid-template-columns:repeat(2,minmax(0,360px));justify-content:center;gap:18px;margin:48px auto 26px}
.dl a{text-decoration:none;background:var(--ink-2);border:1px solid var(--ink-3);border-radius:var(--radius);padding:26px;
  display:block;transition:border-color .2s,transform .2s}
.dl a:hover{border-color:var(--green);transform:translateY(-3px)}
@media (max-width:900px){.grid,.dl{grid-template-columns:1fr}.card.wide{grid-column:auto}.stats{grid-template-columns:1fr 1fr}
  .stat{border-right:0;border-bottom:2px solid var(--ink);padding-left:0!important}}
.dl-title{font-size:clamp(24px,2.6vw,34px);letter-spacing:-.02em;margin:52px 0 0} .dl-title span{color:var(--muted);font-weight:400}
.dl.platforms{grid-template-columns:repeat(3,minmax(0,1fr));max-width:1100px;margin-top:24px}
.plat{background:var(--ink-2);border:1px solid var(--ink-3);border-radius:var(--radius);padding:22px;display:grid;gap:10px;align-content:start}
.plat a{padding:16px 18px;background:var(--ink)}
.gh{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:56px}
.gh a{text-decoration:none;background:var(--ink-2);border:1px solid var(--ink-3);border-radius:var(--radius);padding:28px;
  display:flex;flex-direction:column;gap:10px;transition:border-color .2s,transform .2s}
.gh a .pill{align-self:flex-start} .gh a b{font-size:30px;letter-spacing:-.02em;margin-top:18px}
@media (max-width:900px){.dl.platforms,.gh{grid-template-columns:1fr}}
```

```html
<!-- one panel per system -->
<div class="plat">
  <h4><span class="pill sky">macOS</span></h4>
  <a href=".../app-macos-arm64.tar.gz"><b>Apple silicon</b><span>App · .tar.gz</span></a>
  <a href=".../app-macos-x64.tar.gz"><b>Intel</b><span>App · .tar.gz</span></a>
  <p>Agent: <a href="...">Apple silicon</a> · <a href="...">Intel</a></p>
</div>
<!-- GitHub link card -->
<a class="reveal" href="https://github.com/owner/repo/issues"><span class="pill orange">Issues</span><b>Report a problem</b><span>Bugs, ideas and questions</span></a>
```
