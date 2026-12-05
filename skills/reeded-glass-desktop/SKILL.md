---
name: reeded-glass-desktop
description: Product websites for desktop apps, themes, wallpapers, launchers and customisation tools in an experimental Glass Morphism style — the whole page is a pane of glass over a live "desktop": a fixed WebGL backdrop plays a looping video (or a wallpaper picture) through reeded, fluted glass that slowly flows, while a clear round glass lens follows the pointer and bends the picture with split colours at its rim; scrolling frosts the glass. Every section is a frosted glass pane (backdrop blur, lit edge, offset shadow) holding the real product: an app-window capture, looping clips, a type wall of names, pill lists, a photo mosaic and a live clock drawn as a silhouette. A rainbow-edged arrow cursor, a floating pill nav and one lime action colour finish it. Use when the user asks for "glassmorphism", "glass", "frosted", "liquid glass", "WebGL", "experimental", "shader", "video hero" or a site for a Windows/macOS app, theme studio, wallpaper or widget product. Produces a static page (HTML, tokens.css, styles.css, glass.js) with no build step; Google Fonts only.
---

# Reeded glass desktop

The page *is* the product's promise: a desktop seen through glass. A WebGL canvas fixed behind everything plays a
looping video through **reeded glass** (vertical ribs that each act as a small cylinder lens) and a **clear lens**
that follows the pointer. Over it, every section is a frosted pane. Nothing is decoration for its own sake: the panes
hold the real app, its real numbers and its real media.

The reference build is `example/index.html`, the real website for **SPINNAKER** (a free Windows 11 theme studio):
68 themes, video wallpapers, 26 widgets, taskbar shapes, a Street Cats theme with a cat-head clock. Copy-ready code is
in `references/components.md`; `screenshots/` shows every section at 1440×900 and the phone layout at 390×844.

If the user names a reference site, take its *layout and rhythm* only: never its logo, product names, copy or images.

## 1. Before designing

1. Read the product's README, changelog and settings. Every count on the page (themes, widgets, clips, languages,
   licence, requirements) must come from the code or the docs. Count them; never round up.
2. **Capture the product window only** (on Windows: `PrintWindow` with `PW_RENDERFULLCONTENT`, on macOS:
   `screencapture -l<windowid>`). Never a full-screen grab: it leaks the user's desktop icons, file names, tabs and
   media titles. Crop or recapture anything personal.
3. Pick **one dark, high-contrast loop** for the backdrop (space, night city, ink, a black hole). Bright pastel loops
   fight white headlines: use them inside panes instead.
4. Collect the user's own media (clips, photos, mock-ups). Compress video to 1280px H.264, CRF ~30, 10–15s, no audio,
   `+faststart`; make a poster JPG from each. Keep the whole example under ~10 MB.
5. Credit every third-party clip or photo in the footer (site, photographer or clip id).

## 2. Visual DNA

| Element | Rule |
|---|---|
| Backdrop | Fixed full-viewport `<canvas>` behind `main` (z-index 0). Under it a CSS fallback: the wallpaper picture under a dark scrim, so the page reads with no WebGL and no script. |
| Reeded glass | Ribs ~54px at 900px height (scale with `res.y`), each shifts UV by `slope × 0.012–0.03`, shaded `0.9–1.02` across the rib. Frost (rib strength and dimming) rises with scroll over 1.2 screens. |
| Lens | Radius 0.15 of the viewport height, clear (no ribs inside), refraction `-(d/r)(1-z)·0.09`, R/G/B sampled at ×1.10/×1.00/×0.90 for colour fringes, a thin bright rim and a soft outer shade. Eases to the pointer at 0.12 per frame; drifts on a slow Lissajous path until the first pointer move. |
| Dimming | Picture: 70–86% toward black. Dark video: 25–86%. Inside the lens dim ×0.45 so the lens reads as a clear window. |
| Ground | Deep navy `oklch(16% .035 252)`; it shows only around and under panes. |
| Panes | `background: oklch(97% .01 250 / .09)`, 1px edge at `/ .24`, inset top highlight `/ .14`, `backdrop-filter: blur(22px) saturate(150%)`, radius 26px, shadow `0 24px 60px -24px` (offset, never a glow). Inner media radius 16px with an 8px pane margin. |
| Accent | One lime `oklch(90% .17 118)` with dark ink for the primary action, the selected pill and focus rings. Nothing else is lime. |
| Type | **Sora** 600 display (hero 44–96px, line-height 1.02, `-0.03em`; sections 32–56px); **Figtree** 400–600 body 16px+. Labels are body type, sentence case, never tracked capitals. |
| Cursor | SVG arrow, dark fill, rainbow gradient stroke (`cursor.svg`); over links a rainbow-filled arrow (`cursor-link.svg`). Hotspot 5 3. |
| Pills | Lists of names (widgets, shapes) are 1px-edged pills; the one shown in the picture is the lime pill. |

## 3. Section patterns (top to bottom)

1. **Floating pill nav**: glass pill inset from the edges, sticky 12px from the top: mark, 4–5 anchors, one small
   primary button. Anchors hide under 52rem.
2. **Hero**: left-aligned headline ≤7 words, one sentence ≤12 words with the main count, primary + outline button,
   a small muted hint ("Move the pointer: the page is a pane of glass over a desktop."). The backdrop *is* the hero
   picture; the lens rests to the right of the headline. Mirror the video if its bright part would sit behind text.
3. **Studio**: the product window capture in a pane (1.7fr) beside a pane (1fr) with a heading and a hairline list
   of what one click changes, plus a muted reassurance line.
4. **Type wall**: a pane with a count heading and the product's real names set large in the display face as running
   text, beside a tall pane with a looping clip or a wallpaper.
5. **Wide clip**: a 21:9 pane with a looping video, then a two-column row: heading | one lead sentence with the list.
6. **Pills + clip**: heading, wrapping pills of real feature names, a note; beside a square looping clip.
7. **Signature object** (optional): the product's most charming detail built live in HTML/SVG, for SPINNAKER the
   cat-head clock (SVG silhouette, time updated by script) beside a 3-column photo mosaic, the first photo 2×2.
8. **Capture strip**: a real thin UI capture (taskbar) in a pane with a caption, then the option pills.
9. **Image + note**: a cropped mock-up (crop away anything that looks like a real login) beside a short pane.
10. **Download**: one big pane, huge heading, licence and requirements in one sentence, primary + outline button.
11. **Footer**: dark glass strip, mark, three links, a credits line.

## 4. Motion and interaction

- One `requestAnimationFrame` loop draws the canvas; cancel it when the tab is hidden; render at 0.75× of
  `min(devicePixelRatio, 1.5)`.
- The backdrop video is a detached `<video muted loop playsinline>` uploaded with `texImage2D` each frame once
  `playing` fires; until then the picture texture shows. Texture params: CLAMP_TO_EDGE, LINEAR, no mipmaps.
- In-page clips play only while ≥20% visible (IntersectionObserver) and never with reduced motion.
- `prefers-reduced-motion`: no video, one still frame; the lens jumps (no easing) and redraws only on pointer move
  or scroll. Content is complete with scripting off.
- Hover: buttons lift 1px; nothing animates `width/height/top/left`; no `transition: all`.

## 5. Build rules

- Static files: `index.html`, `tokens.css` (every colour and font as a token), `base.css`, `styles.css`, `glass.js`,
  `media/`. No framework, no build step, relative paths so it works under a GitHub Pages sub-path.
- `overflow-x: clip` on html and body; grids `minmax(0, 1fr)`; container 1240px; one column gap.
- Every `<img>`/`<video>` has width/height, alt or `aria-label`, `loading="lazy"` below the fold, a poster.
- `@supports not (backdrop-filter)` fallback: a stronger solid glass colour.
- Hero headline, sentence and primary action fit 1280×800 without scrolling.

## 6. Copy rules

- The product's own nouns and real counts in headings ("68 themes, 12 of them alive", "26 widgets, no accounts,
  no keys"). No invented metrics, quotes or logos.
- About 80 words per screen; one idea per section; typographic quotes.

## 7. Finish checklist

- [ ] Backdrop runs (WebGL), falls back to the CSS picture, and stills with reduced motion.
- [ ] Lens follows the pointer and the text stays readable over the brightest frame of the video.
- [ ] The product capture shows the app window only; no personal files, tabs or names anywhere.
- [ ] All counts checked against the code; credits for every clip and photo.
- [ ] Focus rings visible on every link and button; rainbow cursor falls back to `auto`/`pointer`.
- [ ] No horizontal scroll at 390px; panes stack to one column under 60rem.
- [ ] Screenshots regenerated: `node scripts/screenshots.mjs example/index.html screenshots`.
