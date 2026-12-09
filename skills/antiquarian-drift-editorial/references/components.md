# Components: antiquarian drift editorial

Copy-ready parts of `example/index.html`. Class names match the example; swap the copy and photos for your own.

## 1. Tokens

```css
:root {
  --color-paper: oklch(91.2% 0.022 83.3);   /* #E9E1D2 */
  --color-ink: oklch(26.6% 0.012 84.6);     /* #28251F */
  --color-ink-2: oklch(36% 0.014 84);
  --color-accent: oklch(40.8% 0.1 14.9);    /* burgundy #762F38 */
  --color-accent-ink: oklch(91.2% 0.022 83.3);
  --color-brass: oklch(64.5% 0.059 79.3);   /* #A18A65 */
  --color-olive: oklch(61.8% 0.019 114.1);  /* #85877A */
  --color-field-2: oklch(80% 0.024 83);     /* quiet text on dark */
  --color-scrim: oklch(18% 0.012 84.6);
  --font-display: "Cormorant Garamond", Georgia, serif;
  --font-body: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --font-outlier: "Antonio", "Arial Narrow", sans-serif;
  --pad: clamp(16px, 4vw, 64px);
  --tile-filter: sepia(0.3) saturate(0.85) contrast(1.06) brightness(0.92);
}
.paper { background: var(--color-paper); color: var(--color-ink); }
.seal  { background: var(--color-accent); color: var(--color-accent-ink); }
.ink   { background: var(--color-ink); color: var(--color-paper); }
```

Fonts: `Antonio:wght@600`, `Cormorant+Garamond:ital,wght@0,500;1,500`, `IBM+Plex+Mono:wght@400;500`, `Inter:wght@400;600`.

## 2. Drift wall (hero)

```html
<header class="hero" id="main">
  <div class="drift" data-drift aria-hidden="true">
    <div class="drift__plane" data-plane>
      <div class="drift__col">
        <figure class="tile"><img src="images/c-joly.jpg" alt=""><figcaption>A03 Joly, 1908</figcaption></figure>
        <!-- 3 tiles per column, 6 columns -->
      </div>
    </div>
  </div>
  <div class="hero__copy">
    <h1><span class="h1-a" data-split data-i18n="h1a">Every book</span><span class="h1-b" data-split data-i18n="h1b">a discovery.</span></h1>
    <div class="hero__aside"><p>…one sentence…</p><a class="btn" href="#ask">Ask for a book</a></div>
  </div>
</header>
```

```css
.hero { position: relative; height: 100svh; min-height: 640px; overflow: hidden; background: var(--color-ink); }
.drift { position: absolute; inset: 0; perspective: 1000px; perspective-origin: 50% 35%;
  mask-image: radial-gradient(ellipse 75% 70% at 55% 50%, #000 40%, transparent 100%); }
.drift__plane { --rx: 16deg; --ry: -14deg; position: absolute; left: -16%; top: -60%; width: 132%; height: 220%;
  display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 18px; transform-style: preserve-3d;
  transform: translateZ(-160px) rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(-7deg); }
.drift__col { display: flex; flex-direction: column; gap: 18px; transform-style: preserve-3d; will-change: transform; }
.tile { position: relative; flex: none; aspect-ratio: 3 / 4; margin: 0; overflow: hidden; border-radius: 6px; transition: transform .5s var(--ease-out); }
.tile img { width: 100%; height: 100%; object-fit: cover; filter: var(--tile-filter) grayscale(.6); transition: filter .5s var(--ease-out); }
.tile::after { content: ""; position: absolute; inset: 0; background: var(--color-scrim); opacity: .5; transition: opacity .5s var(--ease-out); }
.tile:hover { transform: translateZ(70px); }
.tile:hover img { filter: var(--tile-filter); }
.tile:hover::after { opacity: 0; }
.h1-a { display: block; white-space: nowrap; font: 600 clamp(4.5rem, 17vw, 17rem)/.84 var(--font-outlier); text-transform: uppercase; }
.h1-b { display: block; margin-top: .16em; padding-left: .6em; font: italic 500 clamp(3.25rem, 10vw, 10rem)/.9 var(--font-display); color: var(--color-brass); }
@media (max-width: 60rem) {
  .drift__plane { grid-template-columns: repeat(4, minmax(0, 1fr)); width: 180%; left: -40%; }
  .drift__col:nth-child(n+5) { display: none; }
}
```

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const drift = document.querySelector('[data-drift]'), plane = document.querySelector('[data-plane]');
const cols = [...document.querySelectorAll('.drift__col')];
let velocity = 0; // set from Lenis: lenis.on('scroll', e => { velocity = e.velocity; })
if (drift && !reduce) {
  cols.forEach(c => { const kids = [...c.children]; for (let k = 0; k < 2; k++) kids.forEach(n => c.appendChild(n.cloneNode(true))); });
  const state = cols.map((c, i) => ({ c, off: Math.random() * 400, dir: i % 2 ? 1 : -1, speed: 42 * (1 + (Math.random() * 2 - 1) * .45), h: 0 }));
  const measure = () => state.forEach(s => { s.h = s.c.scrollHeight / 3; });
  measure(); addEventListener('resize', measure);
  let rx = 22, ry = -18, trx = 22, tryy = -18, visible = true, last = performance.now();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(drift);
  document.querySelector('.hero').addEventListener('pointermove', e => {
    const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
    trx = 22 - ny * 6; tryy = -18 + nx * 8.4;
  });
  const tick = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (visible) {
      const boost = 1 + Math.min(12, Math.abs(velocity) * .25);
      state.forEach(s => {
        if (!s.h) return;
        s.off += s.speed * boost * dt;
        const m = s.off % s.h, y = s.dir < 0 ? -m : m - s.h;
        s.c.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      });
      rx += (trx - rx) * .06; ry += (tryy - ry) * .06;
      plane.style.setProperty('--rx', rx.toFixed(2) + 'deg');
      plane.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    }
    velocity *= .92;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
```

Fit the uppercase line to its column (different word lengths per language):

```js
const fitHead = () => document.querySelectorAll('.h1-a').forEach(el => {
  el.style.fontSize = '';
  const max = parseFloat(getComputedStyle(el).fontSize), over = el.scrollWidth / Math.max(1, el.clientWidth);
  if (over > 1) el.style.fontSize = Math.max(40, Math.floor(max / over) - 1) + 'px';
});
fitHead(); addEventListener('resize', fitHead); document.fonts?.ready.then(fitHead);
```

## 3. Scrubbed bento gallery (GSAP Flip)

The grid follows GSAP's *Scrubbed Bento Gallery* demo; the third item is the group photo that ends full-screen.

```css
.gallery-wrap { position: relative; width: 100%; height: 100vh; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.gallery { position: relative; width: 100%; height: 100%; flex: none; }
.gallery__item { position: relative; flex: none; overflow: hidden; margin: 0; }
.gallery__item img { width: 100%; height: 100%; object-fit: cover; }
.gallery--bento { display: grid; gap: 1vh; grid-template-columns: repeat(3, 32.5vw); grid-template-rows: repeat(4, 23vh); justify-content: center; align-content: center; }
.gallery--final.gallery--bento { grid-template-columns: repeat(3, 100vw); grid-template-rows: repeat(4, 49.5vh); }
.gallery--bento .gallery__item:nth-child(1) { grid-area: 1 / 1 / 3 / 2; }
.gallery--bento .gallery__item:nth-child(2) { grid-area: 1 / 2 / 2 / 3; }
.gallery--bento .gallery__item:nth-child(3) { grid-area: 2 / 2 / 4 / 3; }
.gallery--bento .gallery__item:nth-child(4) { grid-area: 1 / 3 / 3 / 3; }
.gallery--bento .gallery__item:nth-child(5) { grid-area: 3 / 1 / 3 / 2; }
.gallery--bento .gallery__item:nth-child(6) { grid-area: 3 / 3 / 5 / 4; }
.gallery--bento .gallery__item:nth-child(7) { grid-area: 4 / 1 / 5 / 2; }
.gallery--bento .gallery__item:nth-child(8) { grid-area: 4 / 2 / 5 / 3; }
.js .gallery-cap { opacity: 0; }
```

```js
gsap.registerPlugin(ScrollTrigger, Flip);
const gallery = document.querySelector('[data-bento]'), cap = document.querySelector('[data-cap]');
let flipCtx;
const createTween = () => {
  const items = gallery.querySelectorAll('.gallery__item');
  flipCtx && flipCtx.revert();
  gallery.classList.remove('gallery--final');
  flipCtx = gsap.context(() => {
    gallery.classList.add('gallery--final');
    const state = Flip.getState(items);
    gallery.classList.remove('gallery--final');
    const flip = Flip.to(state, { simple: true, ease: 'expoScale(1, 5)' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: gallery, start: 'center center', end: '+=120%', scrub: true, pin: gallery.parentNode } });
    tl.add(flip).to(cap, { opacity: 1, y: 0, duration: .25 }, .8);
    gsap.set(cap, { y: 30 });
    return () => gsap.set(items, { clearProps: 'all' });
  });
};
createTween();
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { createTween(); ScrollTrigger.refresh(); }, 200); });
```

## 4. Catalogue rows and loupe

```html
<button class="row" type="button" data-book="a01" aria-pressed="true" aria-controls="record-a01">
  <span class="row__code">A01</span>
  <span class="row__t"><span class="row__title">An Account of the Island of Ceylon</span><span class="row__by">Robert Percival</span></span>
  <span class="row__year">1803</span>
</button>
…
<figure class="loupe__lens" data-lens style="--z: 5; --px: .55; --py: .52">
  <img src="images/yigin.jpg" alt=""><span class="loupe__ring" aria-hidden="true"></span>
  <figcaption class="loupe__code" data-lens-code>A01</figcaption>
</figure>
<article class="record" id="record-a01" data-record="a01" data-z="5" data-px=".55" data-py=".52">…</article>
```

```css
.loupe { position: sticky; top: 96px; display: grid; gap: var(--space-lg); }
.loupe__lens { --z: 5; --px: .55; --py: .52; position: relative; aspect-ratio: 4 / 3; overflow: hidden; margin: 0; clip-path: circle(48% at 50% 50%); }
.loupe__lens > img { position: absolute; left: 0; top: 0; width: calc(100% * var(--z)); max-width: none; height: auto;
  /* 0.6506 = lens height / photo height at width 100%: (3/4) / (1153/2000) / 2 — recompute for your photo */
  transform: translate(calc((.5 / var(--z) - var(--px)) * 100%), calc((.6506 / var(--z) - var(--py)) * 100%));
  transition: transform 1.1s var(--ease-in-out); }
.loupe__ring { position: absolute; inset: 0; margin: auto; width: 72%; aspect-ratio: 1; border-radius: 50%;
  box-shadow: 0 0 0 2px var(--color-brass), inset 0 0 60px var(--color-scrim); pointer-events: none; }
```

```js
const rows = [...document.querySelectorAll('.row')], records = [...document.querySelectorAll('[data-record]')];
const lens = document.querySelector('[data-lens]'), code = document.querySelector('[data-lens-code]');
const select = (id, focus) => {
  const rec = records.find(r => r.dataset.record === id); if (!rec) return;
  rows.forEach(r => r.setAttribute('aria-pressed', String(r.dataset.book === id)));
  records.forEach(r => { r.hidden = r !== rec; });
  ['z', 'px', 'py'].forEach(k => lens.style.setProperty('--' + k, rec.dataset[k]));
  code.textContent = id.toUpperCase();
  if (focus) rows.find(r => r.dataset.book === id).focus();
};
rows.forEach((r, i) => {
  r.addEventListener('click', () => select(r.dataset.book));
  r.addEventListener('mouseenter', () => select(r.dataset.book));
  r.addEventListener('keydown', e => {
    const d = /Down|Right/.test(e.key) ? 1 : /Up|Left/.test(e.key) ? -1 : 0; if (!d) return;
    e.preventDefault(); select(rows[(i + d + rows.length) % rows.length].dataset.book, true);
  });
});
```

## 5. Horizontal century

```css
.century { position: relative; overflow: hidden; }
.century__track { display: flex; width: max-content; height: 100vh; }
.panel { position: relative; flex: none; width: 100vw; height: 100%; display: grid; align-content: center; padding: var(--space-4xl) var(--pad) var(--space-2xl); }
.panel--year { width: 88vw; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: var(--space-2xl); align-items: center; }
.panel__big { position: absolute; left: var(--pad); top: 50%; transform: translateY(-50%); font: 600 clamp(8rem, 36vw, 36rem)/.8 var(--font-outlier);
  color: transparent; -webkit-text-stroke: 1.5px color-mix(in oklch, var(--color-accent-ink) 55%, transparent); }
/* without the script (or with reduced motion) it is a vertical list */
html:not(.h-on) .century__track { flex-direction: column; width: auto; height: auto; }
html:not(.h-on) .panel { width: 100%; height: auto; min-height: 70vh; }
```

```js
const sec = document.querySelector('#century'), track = sec.querySelector('[data-track]'), bar = sec.querySelector('[data-bar]');
document.documentElement.classList.add('h-on');
const dist = () => track.scrollWidth - innerWidth;
const hTween = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: {
  trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
  onUpdate: s => gsap.set(bar, { scaleX: s.progress }) } });
track.querySelectorAll('.panel--year').forEach(p => {
  gsap.fromTo(p.querySelector('.panel__big'), { xPercent: 25 }, { xPercent: -25, ease: 'none',
    scrollTrigger: { containerAnimation: hTween, trigger: p, start: 'left right', end: 'right left', scrub: true } });
  gsap.from(p.querySelector('.panel__img'), { clipPath: 'inset(100% 0 0 0)', duration: 1.2, ease: 'expo.out',
    scrollTrigger: { containerAnimation: hTween, trigger: p, start: 'left 60%' } });
});
```

## 6. Smooth scroll, loader and text motion

```js
const lenis = new Lenis({ lerp: .1 });
lenis.on('scroll', e => { velocity = e.velocity; ScrollTrigger.update(); });
gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);

gsap.timeline()
  .from('.loader__word span', { yPercent: 110, duration: .9, ease: 'expo.out' })
  .to(counter, { v: 100, duration: 1.2, ease: 'power2.inOut', onUpdate: renderCount }, 0)
  .to('.loader', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '+=.15')
  .from(heroChars, { yPercent: 120, rotate: 8, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .035 }, '-=.55')
  .from('.drift', { scale: 1.15, opacity: 0, duration: 1.8, ease: 'expo.out' }, '-=1.4');

// manifesto words scrub from 12 % to full
gsap.fromTo(words, { opacity: .12 }, { opacity: 1, stagger: .08, ease: 'none',
  scrollTrigger: { trigger: '.manifesto', start: 'top 70%', end: 'bottom 70%', scrub: true } });
```

Gate the loader with a `js` class set in `<head>` (`.js .loader { display: grid }`) so it never covers the page
without scripting, and remove it at once with reduced motion.

## 7. Language switch (EN / DE / TR)

```html
<div class="lang" role="group" aria-label="Language" data-i18n-attr="aria-label:langLabel">
  <button type="button" data-lang="en" aria-pressed="true" lang="en" aria-label="English">EN</button>
  <button type="button" data-lang="de" aria-pressed="false" lang="de" aria-label="Deutsch">DE</button>
  <button type="button" data-lang="tr" aria-pressed="false" lang="tr" aria-label="Türkçe">TR</button>
</div>
<p data-i18n="heroText">…English text as the no-script fallback…</p>
<img data-i18n-attr="alt:g3" alt="…">
```

```js
const I18N = { en: { … }, de: { … }, tr: { … } };       // same keys in every language
const pick = () => [new URLSearchParams(location.search).get('lang'), localStorage.getItem('lang'),
  ...navigator.languages.map(l => l.slice(0, 2))].find(l => l in I18N) || 'en';
let lang = pick();
const t = k => I18N[lang][k] ?? I18N.en[k] ?? k;
const applyTexts = () => {
  document.documentElement.lang = lang; document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => el.dataset.i18nAttr.split(',')
    .forEach(p => { const [a, k] = p.split(':'); el.setAttribute(a, t(k)); }));
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
};
applyTexts();                     // before splitting text and cloning drift tiles
// on click: set lang, store it, applyTexts(), re-split the hero, rebuild the manifesto scrub,
// fitHead(), then requestAnimationFrame(() => ScrollTrigger.refresh())
```

Check that every key exists in every language with a short Node script before publishing (see the README).
