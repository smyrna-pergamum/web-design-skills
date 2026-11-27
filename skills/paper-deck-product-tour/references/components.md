# Components – paper-deck-product-tour

Copy-ready pieces from `example/site/style.css` and `example/site/app.js`. The example is the complete, working
reference; this file explains the parts in the order you build them.

## 1. Tokens

```css
:root{
  --ink:#161a33; --ink-2:#2a2f55; --paper:#fff; --fog:#f5f6fc;
  --brand:#6b5cf0; --grad:linear-gradient(135deg,#6b5cf0,#8b5cf6 55%,#a855f7);
  /* one colour per module – rename to your product's modules */
  --word:#2f6bea; --excel:#1e9e5a; --slide:#ea6a2a; --note:#7c4ddb;
  --draw:#e3a21a; --pdf:#d93a32; --design:#e0458f; --form:#14a3a3;
  --sans:"Avenir Next","Avenir","Inter","Segoe UI",system-ui,sans-serif;
  --serif:"Lora",Georgia,"Times New Roman",serif;
  --ease:cubic-bezier(.22,.8,.24,1);
  --shadow:0 30px 60px -20px rgba(40,30,120,.35),0 8px 20px -10px rgba(40,30,120,.18);
}
.serif{font-family:var(--serif);font-size:clamp(16px,1.6vw,21px);line-height:1.45}
.big-title{font-weight:700;font-size:clamp(42px,6.4vw,92px);letter-spacing:-.02em;line-height:1.02}
```

Fonts are bundled as woff2 (`@font-face` with `latin` and `latin-ext` unicode ranges, see the top of `style.css`).

## 2. Slide engine

```html
<header class="topbar">…brand… <nav class="topnav">…lang… <a class="pill" href="#download">Download</a></nav></header>
<nav class="dots" aria-label="Sections"></nav>
<main class="deck">
  <section class="slide s-hero" id="intro" data-theme="light">…</section>
  <section class="slide s-belief" data-theme="dark">…</section>
  …
</main>
```

```css
body{overflow:hidden;background:var(--ink)}
.deck{position:fixed;inset:0}
.slide{position:absolute;inset:0;overflow:hidden;visibility:hidden;opacity:0;
  transition:opacity .8s var(--ease),visibility 0s .8s}
.slide.on{visibility:visible;opacity:1;transition:opacity .8s var(--ease),visibility 0s 0s;z-index:2}
/* default entrance for any element marked .rise and for titles */
.slide .rise,.slide .stack-title,.slide .center-title{transition:transform 1s var(--ease),opacity 1s var(--ease)}
.slide:not(.on) .rise{transform:translateY(120px);opacity:0}
.slide:not(.on) .stack-title,.slide:not(.on) .center-title{transform:translateY(30px);opacity:0}
.slide.on .rise{transition-delay:.25s}
body[data-theme="dark"] .topbar,body[data-theme="dark"] .dots{color:#fff}
```

```js
var slides = [].slice.call(document.querySelectorAll(".slide"));
var flow = matchMedia("(max-width:860px),(max-height:560px)");   // phones: normal page
var cur = -1, lock = false;
function go(i) {
  if (flow.matches) { slides[i].scrollIntoView({ behavior: "smooth" }); return; }
  i = Math.max(0, Math.min(slides.length - 1, i));
  if (i === cur) return;
  if (cur >= 0) slides[cur].classList.remove("on");
  slides[cur = i].classList.add("on");
  document.body.dataset.theme = slides[i].dataset.theme;
  lock = true; setTimeout(function () { lock = false; }, 1000);  // one gesture = one slide
}
addEventListener("wheel", function (e) {
  if (flow.matches) return;
  e.preventDefault();
  if (lock || Math.abs(e.deltaY) < 12) return;
  go(cur + (e.deltaY > 0 ? 1 : -1));
}, { passive: false });
// + keydown (Arrow/Page/space/Home/End), touchstart/touchend (> 50 px), dot buttons, [data-goto]
```

## 3. Document page (overview slide)

```html
<div class="page p1 t-word"><span class="glyph">W</span><small>Werkzeug: Word</small>
  <h4>Quarterly Report</h4><div class="lines"></div></div>
```

```css
.page{position:absolute;background:#fff;box-shadow:var(--shadow);padding:26px 28px;overflow:hidden;border-radius:14px;--c:var(--brand)}
.page::before{content:"";position:absolute;inset:0 0 auto;height:6px;background:var(--c)}
.glyph{display:inline-grid;place-items:center;min-width:34px;height:34px;padding:0 6px;border-radius:9px;background:var(--c);color:#fff;font-weight:700}
.t-word{--c:var(--word)} .t-excel{--c:var(--excel)} /* … */
.page .lines{height:70px;background:repeating-linear-gradient(#fff 0 9px,color-mix(in srgb,var(--c) 22%,#fff) 9px 11px,#fff 11px 16px)}
.t-excel .grid{height:90px;background:linear-gradient(90deg,#cdebd9 1px,transparent 1px) 0 0/33.3% 100%,linear-gradient(#cdebd9 1px,transparent 1px) 0 0/100% 22px}
/* positions and "away" states */
.p1{left:4%;top:18%;width:22vw;height:28vh}
.s-tools:not(.on) .p1{transform:translate(-30vw,-10vh)}
```

Content inside pages is drawn with gradients only (ruled lines, a grid, bars, fields) so it scales and never needs
images.

## 4. Sheet with a torn note (module pair)

```html
<div class="sheet rise"><i class="pen"></i>
  <div class="sheet-head"><small>Word Werkzeug Pro</small><h4>Quarterly Report</h4></div>
  <img src="word-werkzeug.png" alt="Word Werkzeug Pro">
  <div class="torn"><img src="excel-werkzeug-pro.png" alt="Excel Werkzeug Pro"></div>
</div>
```

```css
.sheet{position:absolute;left:50%;bottom:-6vh;width:min(64vw,860px);height:62vh;margin-left:min(-32vw,-430px);
  background:#fff;border-radius:16px 16px 0 0;box-shadow:var(--shadow);padding:22px 34px 0}
.torn{position:absolute;right:-5%;bottom:12%;width:52%;background:#f4f4f2;padding:14px;transform:rotate(3deg);
  box-shadow:0 20px 40px -10px rgba(0,0,0,.35);
  clip-path:polygon(0 3%,4% 0,9% 2%,15% 0,22% 3%,30% 1%,38% 3%,46% 0,55% 2%,63% 0,71% 3%,80% 1%,88% 3%,95% 0,100% 2%,
    100% 97%,95% 100%,88% 98%,80% 100%,71% 97%,63% 100%,55% 98%,46% 100%,38% 97%,30% 100%,22% 98%,15% 100%,9% 97%,4% 100%,0 98%);
  transition:transform 1.1s .6s var(--ease),opacity .9s .6s}
.slide:not(.on) .torn{transform:translate(40%,10%) rotate(14deg);opacity:0}
```

## 5. Belief panel with a rainbow edge

```css
.panel{width:min(560px,86vw);min-height:min(78vh,620px);background:#1f2448;border-radius:18px;
  border-top:6px solid transparent;
  border-image:linear-gradient(90deg,#2f6bea,#1e9e5a,#e3a21a,#ea6a2a,#d93a32,#7c4ddb) 1;
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.s-belief .panel h2:last-of-type{background:linear-gradient(90deg,#7aa2ff,#b794ff 50%,#ff8fc1);
  -webkit-background-clip:text;background-clip:text;color:transparent}
.s-belief.on .panel>*:nth-child(2){transition-delay:.4s}  /* lines appear one by one */
```

## 6. Floating outline shapes

```html
<div class="shapes color-shapes"></div>   <!-- filled by script; add .soft for lower opacity -->
```

```js
var SHAPES = { tri:'<svg viewBox="0 0 100 100"><path d="M50 10 L92 86 L8 86 Z"/></svg>', /* sq, ci, arc, ln */ };
var LAYOUT = [["tri",8,12,90,-10],["sq",62,9,60,14] /* [shape, left%, top%, size px, rotation] … */];
var COLOURS = ["#2F6BEA","#1E9E5A","#EA6A2A","#7C4DDB","#E3A21A","#D93A32","#E0458F","#14A3A3","#6B5CF0"];
document.querySelectorAll(".shapes").forEach(function (box, bi) {
  box.innerHTML = LAYOUT.map(function (s, i) {
    return SHAPES[s[0]].replace("<svg", '<svg style="left:'+s[1]+'%;top:'+s[2]+'%;width:'+s[3]+'px;height:'+s[3]+
      'px;stroke:'+COLOURS[(i+bi*2)%COLOURS.length]+';rotate:'+s[4]+'deg;animation-delay:-'+((i*1.7+bi)%9)+
      's;--dx:'+((i%3)-1)*18+'px;--dy:'+(i%2?20:-24)+'px"');
  }).join("");
});
```

```css
.shapes{position:absolute;inset:0;pointer-events:none;z-index:1}
.shapes svg{position:absolute;fill:none;stroke-width:7;stroke-linejoin:round;stroke-linecap:round;
  animation:float 9s ease-in-out infinite alternate}
@keyframes float{to{transform:translate(var(--dx,14px),var(--dy,-22px)) rotate(var(--r,18deg))}}
```

## 7. Typing assistant bubble

```html
<div class="bubble"><div class="avatar"><img src="site/logo.svg" alt=""></div>
  <div><b>AI Werkzeug</b><p class="typed" data-i18n="ai.bubble">I summarised your meeting notes…</p></div></div>
```

```js
function typeBubble() {               // call from go() when the AI slide opens
  var el = document.querySelector(".typed"), text = bubbleText, i = 0;
  clearInterval(typer); el.textContent = ""; el.classList.add("typing");
  setTimeout(function () {
    typer = setInterval(function () {
      el.textContent = text.slice(0, ++i);
      if (i >= text.length) { clearInterval(typer); el.classList.remove("typing"); }
    }, 22);
  }, 1300);                            // wait for the bubble's own entrance
}
```

```css
.typed.typing::after{content:"▍";animation:blink 1s steps(1) infinite;color:var(--brand)}
```

## 8. Phone frame and fan

```css
.phone{border-radius:30px;border:8px solid var(--ink);background:var(--ink);overflow:hidden}
.phone img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:22px}
.phones .phone{position:absolute;bottom:0;width:min(15vw,230px);aspect-ratio:874/1800;transition:transform 1.1s var(--ease)}
.phones .f1{left:2%;transform:rotate(-10deg) translateY(10%)}  /* f2 -5deg, f3 centre, f4 5deg, f5 10deg */
.s-mobile:not(.on) .phone{transform:translateY(60vh)!important;opacity:0}
```

## 9. Book-cover download

```css
.cover{width:min(34vw,420px);height:78vh;border-radius:6px 18px 18px 6px;
  background:linear-gradient(160deg,#2f6bea 0%,#6b5cf0 45%,#a855f7 75%,#e0458f 100%);
  box-shadow:var(--shadow),inset 8px 0 0 rgba(0,0,0,.06)}              /* the inset is the spine */
.cover-box{background:rgba(22,26,51,.92);border-radius:10px;color:#fff;outline:2px solid #fff;outline-offset:-10px}
```

## 10. Phone layout

Below 860 px width (or 560 px height) the same markup becomes a scrolling page:

```css
@media (max-width:860px),(max-height:560px){
  body{overflow:auto} .deck{position:static} .dots{display:none}
  .slide{position:relative;visibility:visible;opacity:1;transition:none;padding-bottom:56px}
  .pages{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:0 20px}
  .pages .page{position:relative;inset:auto;width:auto;height:170px;transform:none!important;opacity:1!important}
  .sheet{position:relative;left:auto;bottom:auto;margin:34px auto 0;width:calc(100% - 32px);height:auto}
}
```

and the script adds `.on` to every slide, sets the light theme and types the bubble when it scrolls into view
(`IntersectionObserver`, threshold 0.4).

## 11. Translations

```js
var T = { en: {}, de: { "hero.title": "Das ist Office Werkstatt", … }, tr: { … } };
var nodes = document.querySelectorAll("[data-i18n]");
nodes.forEach(function (n) { T.en[n.dataset.i18n] = n.innerHTML; });  // English comes from the HTML
function setLang(l) {
  nodes.forEach(function (n) { var v = T[l][n.dataset.i18n]; n.innerHTML = v != null ? v : T.en[n.dataset.i18n]; });
  document.documentElement.lang = l;
  try { localStorage.setItem("ow-lang", l); } catch (e) {}
}
```
