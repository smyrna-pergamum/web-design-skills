---
name: fluid-ink-launch
description: Build a bold launch or product page for a tool, app or open-source project in a dark "motion studio" style — near-black page with cream text, huge tight grotesque headlines, bright pill labels (green, lilac, orange, pink, sky, lime), a rainbow WebGL fluid-ink cursor that splashes on click with a short sound, a glass snow globe hero that holds the product icon and shakes when clicked, a block of tilted colourful hashtag pills, pinned horizontal step cards, a cream stats panel with counters, screenshot gallery, per-platform download cards and GitHub link cards. Use when the user wants an experimental, playful, GSAP-style or "creative coding" landing page for a developer tool, app release or side project. Produces a single HTML file (GSAP + ScrollTrigger from a CDN) that stays readable without WebGL or motion.
---

# Fluid ink launch

A launch page that feels like a motion studio's showreel but still sells a real product: oversized type, colour
blocks, and two pieces of physics you can touch — ink that follows the pointer and a snow globe you can shake.
The reference build is `example/index.html` (STOWAWAY, a portable offline AI on a USB stick, English).
Detailed code is in `references/components.md`; `screenshots/` shows every section on desktop and mobile.

If the user names a reference site (for example gsap.com), take its *style* only: colours, rhythm, type scale.
Never copy its logo, mascots, illustrations, copy or code.

## 1. Before designing

1. Collect the real content: one-line promise, 12–20 one-word hashtags, 3–4 steps of how it works, 5–6 features,
   3–4 measured numbers **with where and how they were measured**, screenshots, the release files for every
   platform, repository links (source, releases, issues, docs, CI, license), credits.
2. Decide what goes inside the snow globe: the product icon on a dark square works best (draw it to a canvas,
   so there are no CORS problems). A photo works too.
3. Pick one short, soft sound for the click splash (a drop, a tick). Under ~5 KB, mono MP3. The visitor can
   mute it and the choice is remembered.
4. Check the effect licences (see §5). The fluid cursor and snow globe come from React Bits
   (MIT + Commons Clause): use them inside a site, never re-publish them as components.

## 2. Visual DNA

| Element | Rule |
|---|---|
| Page | Near-black `#0e100f`, raised surfaces `#191c1a`, lines `#2a2e2b`. Text cream `#fffce1`, muted `#a5a28f`. |
| Accents | Six flat brights, used as *blocks*, never as gradients: green `#0ae448` (primary, CTA), lilac `#9d95ff` (headline second half), orange `#ff8709` (status pill), pink `#fec5fb`, sky `#00bae2`, lime `#abff84`. Text on them is the page black. |
| Type | One grotesque, **Bricolage Grotesque** 800 for display (`letter-spacing:-.04em`, `line-height:.88–.92`, up to ~150px), 400 for body at 18–20px. **JetBrains Mono** 13px uppercase for eyebrows and pills. |
| Headlines | Two parts: a cream statement and a coloured punchline — "Four steps. **One stick.**" |
| Shapes | Full pills for buttons, labels and the floating nav; 22px-radius cards; one 40px-radius cream panel that breaks the dark rhythm. |
| Motion | Fast in, soft out (`expo.out`), lines rise from a mask, sections pin and scrub. Physics only where the visitor touches. |

## 3. Section patterns

1. **Floating nav** – a blurred pill bar: icon + name, section links, a sound toggle (`aria-pressed`) and a
   source-code button. Keep it clean: status labels belong in the hero pill or the download note. On phones the
   links hide.
2. **Hero** – green version pill, three-line headline (last line green), one sentence, primary green button and
   a ghost button; the snow globe on the right (below on phones) with a mono hint "Click or drag the globe".
3. **Hashtags** – a centred wrap of big pill tags (`#offline`, `#no-install`, `#windows`…), each in one of the six
   colours or a cream outline, alternately tilted −2°/+2.5°; they pop in in random order and straighten on hover.
4. **Steps** – pinned section, coloured cards (green, lilac, orange, pink) with a giant number, title and one
   sentence slide sideways while the visitor scrolls; a plain vertical stack on phones.
5. **Features** – 3-column grid of dark cards, each with a coloured pill, a short title, one sentence and a
   blurred glow in its colour; two cards span two columns. Put an interactive-looking detail in the lead card
   (for STOWAWAY: the three permission choices).
6. **Numbers** – the cream panel: eyebrow with date, a plain headline ("Test results."), four stats with ruled dividers and counters,
   a footnote with the test setup. Its corners round in as it scrolls into view.
7. **Screens** – one large and two stacked screenshots with captions.
8. **Download** – a giant two-word headline ("Pack it."), the installer cards first, then one panel per system
   (Windows, macOS, Linux; colour pill on top) with a card per architecture and small links for extra files; an
   honest note (unsigned builds) and a link to all files.
9. **GitHub links** – six cards (source, releases, issues, design doc, CI builds, license), each with a colour
   pill, a title and one line.
10. **Footer** – story line, source/design/issue links, credits for libraries and effects.

## 4. Signature effects

* **Fluid ink cursor** (React Bits *Splash Cursor*): full-screen WebGL2 fluid sim in a `position:fixed;
  pointer-events:none` layer above the page; settings `rainbow size 1 force 1 swirl 3 trail 1 clickSplash`.
  It sleeps when idle and clears the screen. Skip it entirely with reduced motion; without WebGL2 it returns
  nothing and the page is unchanged.
* **Splash sound**: an `onSplash` callback plays the sound through Web Audio (decoded once, random
  `playbackRate` 0.85–1.2 so repeats don't sound mechanical, gain ~0.55); falls back to a cloned `<audio>`.
  Clicks are user gestures, so no autoplay rules are broken. A mute button stores the choice in `localStorage`.
* **Snow globe** (React Bits *Snow Globe*): refracting glass sphere with falling snow that piles up; click shakes it,
  drag throws it, a gentle mouse pass stirs the snow. Feed it a canvas with the product icon. Give the canvas a
  *bleed* (it reaches ~45% past its box and ignores the pointer, the box takes the events) and clamp the drag to
  the canvas, so a dragged globe is never cut off; `overflow-x:clip` on `html` stops the bleed from scrolling. `onShake` plays the
  same sound. If WebGL2 is missing, show a CSS circle with the icon.
* **GSAP** (core + ScrollTrigger, CDN): masked line rise for the hero headline, staggered fades for the hero copy,
  hashtag pop-in (`back.out`, random stagger, `clearProps` so the CSS tilt returns), pinned horizontal rail with `invalidateOnRefresh`
  (desktop only, via `gsap.matchMedia`), card reveals, counters, the cream panel's radius scrub.

## 5. Build rules

* Standalone HTML with doctype, charset, viewport and description meta. Google Fonts; GSAP 3.13 core and
  ScrollTrigger from jsDelivr; the effect code inline (or `fx.js` next to the page on a real site).
* Effects are decoration: every word and link is in the HTML and readable with JavaScript, WebGL or motion off.
* `prefers-reduced-motion`: no fluid cursor, no GSAP animations (content is visible by default), the snow globe
  settles before the first frame and nothing moves.
* Accessibility: skip link, visible focus ring in green, `aria-label`s on icon buttons, the globe has `role="img"`
  and a label, decorative layers are `aria-hidden`, alt text on every screenshot.
* Performance: the fluid sim and the globe stop their loops when idle or off-screen; device pixel ratio capped at 2;
  ~9 000 flakes on desktop is enough.
* Mobile (390px): single column, globe under the hero copy, stacked steps, 2×2 stats, no horizontal scroll.
* Licences: React Bits components are MIT + Commons Clause — keep their notice in the code, credit them in the
  footer, and don't sell or re-distribute the components on their own. Install them from
  [reactbits.dev](https://reactbits.dev) for your own project instead of copying a port.

## 6. Writing the copy

* Short and concrete: "Your AI, wherever you go." "Four steps. One stick." "Pack it."
* Numbers only if they were measured; say on what hardware and when. Mark experimental releases as such.
* Sentence case everywhere except mono eyebrows and pills.

## 7. Finish checklist

- [ ] Every claim and number is real and sourced; every download link points to a file in the release.
- [ ] Page is complete with WebGL off and with reduced motion on.
- [ ] Sound plays only on a click/tap and can be muted; the choice survives a reload.
- [ ] No horizontal scroll at 390px; nav fits on small phones.
- [ ] Effect licences credited in the footer and kept in the code.
- [ ] Screenshots at 1440×900 and 390×844 (`node scripts/screenshots.mjs example/index.html screenshots`; Chrome with
      SwiftShader so WebGL renders headless; the script draws an ink stroke and a click splash).
