# Components: reeded glass desktop

Copy-ready parts of `example/`. The full working versions are `example/glass.js`, `example/styles.css` and
`example/tokens.css`.

## 1. Tokens (tokens.css)

```css
:root {
  --color-paper: oklch(16% 0.035 252);
  --color-ink: oklch(97% 0.008 250); --color-ink-2: oklch(88% 0.015 250); --color-muted: oklch(76% 0.02 250);
  --color-rule: oklch(97% 0.008 250 / 0.18);
  --color-accent: oklch(90% 0.17 118); --color-accent-ink: oklch(22% 0.05 125); --color-focus: oklch(90% 0.17 118);
  --color-glass: oklch(97% 0.01 250 / 0.09); --color-glass-strong: oklch(20% 0.04 252 / 0.62);
  --color-glass-edge: oklch(97% 0.01 250 / 0.24); --color-glass-shine: oklch(97% 0.01 250 / 0.14);
  --color-scrim: oklch(12% 0.03 252 / 0.55); --color-shadow: oklch(8% 0.03 252 / 0.45);
  --font-display: "Sora", ui-sans-serif, system-ui, sans-serif;
  --font-body: "Figtree", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 26px; --radius-inner: 16px; --radius-pill: 999px;
  --shadow-card: 0 24px 60px -24px var(--color-shadow);
  --container: 1240px;
}
```

## 2. Backdrop markup and fallback

```html
<div class="backdrop" aria-hidden="true"><canvas id="glass"></canvas></div>
```

```css
.backdrop { position: fixed; inset: 0; z-index: 0;
  background: var(--color-paper) url("media/gradient.jpg") center / cover no-repeat; }
.backdrop::after { content: ""; position: absolute; inset: 0; background: var(--color-scrim); }
.backdrop canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0;
  transition: opacity var(--dur-long) var(--ease-out); }
.backdrop.gl::after { display: none; }            /* the shader dims by itself */
.backdrop.gl canvas { opacity: 1; }
main, .nav, .foot { position: relative; z-index: 10; }
```

## 3. The fragment shader

```glsl
precision highp float;
varying vec2 v;
uniform sampler2D img;
uniform vec2 res, imgRes, mouse;          // canvas px, texture px, lens centre (canvas px, y up)
uniform float time, frost, dimBase, flip; // flip = 1 mirrors the video

vec2 cover(vec2 uv) {                     // object-fit: cover
  float ra = res.x / res.y, ri = imgRes.x / imgRes.y;
  vec2 s = ra > ri ? vec2(1.0, ri / ra) : vec2(ra / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}
vec3 tap(vec2 uv) { return texture2D(img, cover(vec2(mix(uv.x, 1.0 - uv.x, flip), 1.0 - uv.y))).rgb; }

void main() {
  vec2 uv = v, px = uv * res;
  float t = time * 0.04;
  vec2 w = uv + 0.035 * vec2(sin(uv.y * 3.1 + t * 2.0), cos(uv.x * 2.4 - t * 1.6)); // slow drift

  float rib = 54.0 * (res.y / 900.0);     // reeded glass
  float slope = fract(px.x / rib) * 2.0 - 1.0;
  float ribPower = mix(0.012, 0.03, frost);
  w.x += slope * ribPower;

  vec2 d = (px - mouse) / res.y;          // lens
  float r = 0.15, dist = length(d);
  float inLens = 1.0 - smoothstep(r - 0.004, r, dist);
  float z = sqrt(max(0.0, 1.0 - (dist * dist) / (r * r)));
  vec2 bend = -(d / r) * (1.0 - z) * 0.09 * inLens;
  w.x -= slope * ribPower * inLens;       // clear glass inside the lens

  vec3 col = vec3(tap(w + bend * 1.10).r, tap(w + bend).g, tap(w + bend * 0.90).b);
  col *= mix(1.0, 0.9 + 0.12 * (1.0 - abs(slope)), 1.0 - inLens);
  float rim = smoothstep(r - 0.01, r - 0.002, dist) * inLens;
  float shade = smoothstep(r + 0.05, r, dist) * (1.0 - inLens);
  col += rim * 0.22;
  col *= 1.0 - shade * 0.25;

  float dim = mix(dimBase, 0.86, frost);  // 0.7 for a picture, 0.25 for a dark video
  col = mix(col, col * 0.3, dim * (1.0 - inLens * 0.55));
  gl_FragColor = vec4(col, 1.0);
}
```

## 4. Video as the texture

```js
const v = document.createElement('video');
v.src = 'media/blackhole.mp4'; v.muted = true; v.loop = true; v.playsInline = true;
v.addEventListener('playing', () => {
  video = v;
  gl.uniform2f(u.imgRes, v.videoWidth, v.videoHeight);
  gl.uniform1f(u.dimBase, 0.25);
  gl.uniform1f(u.flip, 1);
}, { once: true });
v.play().catch(() => {});
// in draw():
if (video && video.readyState >= 2) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
```

Texture setup: `CLAMP_TO_EDGE` on S and T, `LINEAR` min filter, no mipmaps (video sizes are not powers of two).
Lens easing: `lens += (target - lens) * 0.12` per frame; `uniform mouse = (lens.x * scale, h - lens.y * scale)`.
Frost: `Math.min(1, scrollY / (innerHeight * 1.2))`.

## 5. Glass pane

```css
.pane {
  background: var(--color-glass);
  border: 1px solid var(--color-glass-edge);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card), inset 0 1px 0 var(--color-glass-shine);
  -webkit-backdrop-filter: blur(22px) saturate(150%);
  backdrop-filter: blur(22px) saturate(150%);
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .pane { background: var(--color-glass-strong); }
}
.clip { overflow: hidden; padding: 8px; }
.clip > video, .clip > img { width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-inner); }
```

## 6. Rainbow cursor

```css
html { cursor: url("media/cursor.svg") 5 3, auto; }
a, button, .btn, summary { cursor: url("media/cursor-link.svg") 5 3, pointer; }
```

`cursor.svg` (40×46): arrow path `M5 3 L5 36 L13.5 28 L19.5 41.5 L25.5 39 L19.8 25.8 L31 25.8 Z`, fill near-black,
3.2px stroke with a diagonal rainbow `linearGradient` (red, orange, yellow, green, teal, blue, violet).
`cursor-link.svg`: the same arrow filled with the gradient and a dark outline.

## 7. Silhouette clock (signature object)

```html
<div class="cat-clock" aria-hidden="true">
  <svg viewBox="0 0 320 270">
    <path class="face" d="M46 132 L58 18 Q60 10 68 14 L134 64 Q160 58 186 64 L252 14 Q260 10 262 18 L274 132 Q286 252 160 258 Q34 252 46 132 Z"/>
    <path class="ear" d="M70 36 L118 70 Q90 78 74 98 Z M250 36 L202 70 Q230 78 246 98 Z"/>
    <path class="whisk" d="M10 168 L86 178 M14 196 L86 192 M310 168 L234 178 M306 196 L234 192"/>
  </svg>
  <span class="cat-time" data-cat-time>12:30</span>
  <i class="cat-nose"></i>
</div>
```

```js
const el = document.querySelector('[data-cat-time]');
const tick = () => { el.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }); };
tick(); setInterval(tick, 15000);
```

## 8. In-page clips

```js
const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())), { threshold: 0.2 });
document.querySelectorAll('video[data-autoplay]').forEach((v) => io.observe(v));
```

Skip the observer when `matchMedia('(prefers-reduced-motion: reduce)').matches`; the poster stays.

## 9. Encoding the media

```bash
ffmpeg -i in.mp4 -t 12 -an -vf "scale=1280:-2,fps=24" -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p -movflags +faststart out.mp4
ffmpeg -ss 2 -i out.mp4 -frames:v 1 -q:v 4 out.jpg
```
