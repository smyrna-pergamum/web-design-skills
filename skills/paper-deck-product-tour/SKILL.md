---
name: paper-deck-product-tour
description: Product websites told as a full-screen slide deck of paper and screenshots — one wheel turn or key press per slide, a dot rail on the right, light and dark slides alternating, white document pages with a coloured top edge flying in from the corners, real app screenshots on paper sheets with a torn-paper second sheet, floating outline shapes (triangles, squares, arcs) in the product's colours, a belief panel with a rainbow top border, a typing AI chat bubble, a fan of phones, and a book-cover download slide. On phones it becomes a normal scrolling page. Use when the user asks for a product tour, a "keynote-style" or "presentation-like" landing page, a site for an office suite, productivity, document, note, design or developer app with several modules, or wants a site restyled in this way. Produces one HTML page, one CSS file and one dependency-free script with an EN/DE/TR dictionary, bundled fonts and no CDN.
---

# Paper deck product tour

The site is a keynote. Each slide is one idea, shown full-screen; the visitor turns the page with the wheel, the arrow
keys, a swipe or the dots. Light, paper-white slides alternate with saturated colour slides so every turn feels like a
new chapter. What fills the slides is paper: document pages, sheets with real screenshots, torn notes, a stack of
papers and a book cover. It suits products that are made of several tools or modules and want to look friendly,
organised and real.

The reference build is `example/index.html` (the real **Office Werkstatt** website, an open-source offline office
suite with nine "Werkzeuge"); detailed code is in `references/components.md`; `screenshots/` shows every slide at
1440×900 and the phone layout at 390×844.

## 1. Before designing

* List the product's **modules** (tools, apps, features with their own screen). Give each one a colour and a one-letter
  glyph (`W`, `X`, `S`, `PDF` …). These colours are the whole palette; the brand gradient is the only extra.
* Collect **real screenshots** of every module, desktop and phone. The deck shows the product; never mock it up with
  invented UI or stock photos.
* Write the **story in 8–11 slides**: hero → belief → overview of all modules → 2–3 module pairs → a differentiator
  (offline, privacy, AI …) → platforms → download. One idea per slide.
* Take version numbers, platforms, languages and licence from the release notes. Never invent users, ratings or press.

## 2. Visual DNA

| Element | Rule |
|---|---|
| Ground | Light slides: `#f5f6fc` fog with four soft pastel radial blobs (blue, peach, mint, lilac) in the corners. Dark slides: navy `#161a33` with a radial lift, or one full-bleed gradient per module pair (pink→orange for design, violet for AI, green→teal for mobile). |
| Ink | `#161a33` on light, white on dark. Secondary `#2a2f55`; page labels `#a7a7a4`. |
| Module colours | Word `#2f6bea`, Excel `#1e9e5a`, Slide `#ea6a2a`, Note `#7c4ddb`, Draw `#e3a21a`, PDF `#d93a32`, Design `#e0458f`, Form `#14a3a3`. Used for page top edges, glyph tiles, card borders, floating shapes. |
| Brand | One violet gradient `linear-gradient(135deg,#6b5cf0,#8b5cf6 55%,#a855f7)` for pills, badges and the active dot. |
| Display type | Avenir Next → Inter 700, `letter-spacing:-.02em`, `line-height:1.02`, `clamp(42px,6.4vw,92px)`. Title case, ≤ 4 words. |
| Sub / body type | Lora 400 serif, `clamp(16px,1.6vw,21px)`, one line under every title. UI text in the sans. |
| Shapes | Paper radius 14–16 px; sheets rounded only at the top and cut off by the slide's bottom edge; pills 999 px; glyph tiles 9 px. |
| Shadows | One shared shadow: `0 30px 60px -20px rgba(40,30,120,.35), 0 8px 20px -10px rgba(40,30,120,.18)`. |
| Decoration | Outline shapes only (triangle, square, circle, arc, line), 7 px stroke, round joins, drifting slowly. No icons fonts, no illustrations. |
| Navigation | Logo and wordmark top-left; language buttons, GitHub link and a gradient "Download" pill top-right; a dot rail at the right edge. The bar turns white on dark slides (`body[data-theme]`). |

## 3. Section patterns

1. **Hero** (light) — title "Introducing …" and one serif line; below it the main app screenshot on a white card, a
   phone frame on the left and a second screenshot on the right; a mouse-wheel hint at the bottom.
2. **Belief** (dark) — a tall navy panel with a rainbow top border (the module colours), alternating serif lines and
   huge sans lines: "Because we believe / Great Work / starts in / Your Own Workshop". The last huge line is gradient
   text. Coloured outline shapes float behind it.
3. **All modules** (light) — six document pages, one per module (coloured top edge, glyph tile, label "Werkzeug: Word",
   a document name, and CSS-drawn content: ruled lines, a grid, bars, form fields) fly in from the corners around a
   centred title.
4. **Module pair** (light or colour) — centred title and subtitle; a big paper sheet rises from the bottom with the
   first module's screenshot; the second module's screenshot sits on a torn, tilted note on top of it.
5. **AI / assistant** (violet) — three screenshots rise as cards along the bottom; a white chat bubble with the
   product's avatar types its sentence when the slide opens.
6. **Differentiator** (light, warm) — a stack of three papers, the front one with a round stamp ("stays on your
   machine") that lands with a scale-in; title over it with a white glow.
7. **Mobile** (green→teal) — a "New in x.y" badge, title, a white download pill and a fan of five phones (rotated
   ±10°, ±5°, 0°) rising from below.
8. **Platforms** (light) — four cards with a coloured top border, a square icon tile, a heading and a serif sentence;
   a "New" badge where true.
9. **Download** (light + dark band) — a book cover in the brand gradient with a title plate and the version; a perks
   list with coloured tiles; a dark band with the download pills, a ghost button and the footer.

## 4. Signature interactions

* **One gesture, one slide** — wheel (`deltaY > 12`), arrow/Page keys, space, Home/End, swipe > 50 px and the dots call
  `go(i)`; a 1 s lock stops a trackpad from skipping slides. The current slide gets `.on`; everything else is
  `visibility:hidden`.
* **Enter from outside** — every element has its "away" state under `.slide:not(.on)` (pages off-screen, sheets 120 px
  lower, torn note rotated and pushed right, phones 60 vh lower) and transitions to its place with
  `cubic-bezier(.22,.8,.24,1)` over ~1 s, staggered with `transition-delay`.
* **Theme follows the slide** — `body.dataset.theme = slide.dataset.theme` recolours the top bar and the dots.
* **Typing bubble** — on the AI slide the text is re-typed (22 ms per character, block caret) each time the slide opens.
* **Loader** — the logo hexagon and its letter draw themselves with `stroke-dashoffset` (1.3 s), then the deck fades in.
* **Floating shapes** — generated from one layout table so every slide's shapes differ; `--dx/--dy/--r` drift with
  `alternate` animation.
* **Phones** (≤ 860 px wide or ≤ 560 px tall) — the deck is turned off: slides become ordinary sections, everything is
  shown in place, pages become a 2-column grid, and the bubble types when it scrolls into view.
* **Reduced motion** — all animations and transitions are cut to 0.01 s; the deck still works.

## 5. Build rules

* Three files: `index.html`, `site/style.css`, `site/app.js`, plus `site/fonts/` (Inter, Lora woff2, OFL licence) and
  the screenshots. No CDN, no framework, no build step: the site must work offline and from `file://`.
* English is in the HTML; other languages are a dictionary keyed by `data-i18n`. The choice is remembered in
  `localStorage` (wrapped in `try`) and defaults to `navigator.language`.
* Every slide is a `<section class="slide" data-theme="light|dark">`; the dot buttons get `aria-label`s; decorative
  shapes and the loader are `aria-hidden`; screenshots have real `alt` text.
* `#download` links jump to the last slide; the brand jumps to the first (`data-goto`).
* No horizontal scroll at 390 px; titles never break inside a word; images keep `object-position:left top` so the
  important corner of each screenshot stays visible.

## 6. Writing the copy

* Titles are short and declarative ("Write & Calculate", "No internet?", "Runs Everywhere"); the serif line under them
  carries the facts (formats, counts, platforms).
* Name modules the way the product does (here: "Word Werkzeug Pro"). Version numbers only on the badge and the cover.
* Each language is written, not machine-translated word for word; keep German compounds and Turkish suffixes short
  enough for the hero.

## 7. Finish checklist

- [ ] Every module has one colour, one glyph and at least one real screenshot.
- [ ] Wheel, keys, swipe and dots move exactly one slide; Home/End and `#download` work.
- [ ] Top bar and dots are readable on every slide (theme set on each `section`).
- [ ] The AI bubble types in every language and restarts when the slide reopens.
- [ ] Phone layout scrolls normally, shows every element and has no horizontal scroll at 390 px.
- [ ] Works offline: no external fonts, scripts or images.
- [ ] Facts (version, platforms, languages, licence) match the latest release.
- [ ] Screenshots of every slide at 1440×900 and 390×844 (`node scripts/screenshots.mjs example/index.html screenshots`).
