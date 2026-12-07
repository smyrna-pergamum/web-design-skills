---
name: atlasio-cinematic-studio
description: Cinematic one-page websites for independent strategy, design and technology studios that sell a "beyond boundaries" positioning — an Obsidian canvas (#09090B) with graphite, steel and ivory tones and a lime accent (#C3FF38), Space Grotesk/Sora display type over Inter/Manrope body, and a full-viewport looping film background that cycles through five scenes with crossfade, an intro mark, manifesto, film showcase, expertise and wide-horizon sections, selectable soundtracks and motion controls, as one standalone HTML file with no frameworks. Use for cinematic agency or studio one-pagers, full-screen video heroes, motion-rich landing pages and "Designing the future through creativity and technology." brand sites, and when the user asks for an Obsidian-to-lime cinematic look, a five-scene film cycle or a dark premium studio site.
---

# Atlasio cinematic studio

A one-page website that presents an independent strategy / design / technology studio as a cinematic brand. The
reference build is `example/index.html` (Atlasio, a fictional studio, English). Detailed code is in
`references/components.md`; `screenshots/` shows every section on desktop and mobile.

The metaphor of the whole site: the studio is the horizon. Visitors are taken through five moving perspectives —
golden hour, fog, silhouette, night, light — before landing on the idea that the future is a beginning.

## 1. Before designing

1. **Lock the brand space.** One fictional studio, three disciplines (strategy, design, technology), one tagline:
   "Designing the future through creativity and technology." One signature line: "Beyond boundaries."
2. **Gather five royalty-free film loops** in one visual family (golden hour light, fog over forest, lone silhouette at
   sea, night mountains, rising light / volcano smoke). Keep them muted, `playsinline`, loopable; compress each to a
   poster + mp4 per the media pipeline in §5.
3. **Gather two music tracks** (cinematic background, atmospheric tension) from the same library family. Background
   loops only; the visitor chooses.
4. **Decide the narrative arc** in five scenes: introduction → the unknown → the human perspective → beyond the night →
   a new beginning.

## 2. Visual DNA

| Element | Rule |
|---|---|
| Canvas | Obsidian `#09090B`, Graphite `#202024`, Steel `#777777`, Ivory `#F4F3EF`, Accent Lime `#C3FF38`. Dark-first; ivory text only on lit sections; accent reserved for one emphasized word and one action at a time. |
| Type | Display: Space Grotesk (weight 500, tight `-0.07em`), italic Sora for the single accent word (`#C3FF38`); body: Inter / Manrope. |
| Hero | Full-viewport `<video>` layers with a dark gradient overlay, giant headline with an italic accent line, one-line lead, two CTAs, scene dots, motion control and compact previous / sound / next soundtrack controls at the bottom right. |
| Intro | Fixed overlay, Obsidian background, "atlasio." mark in accent, mark animation, fade out. |
| Sections | Light/ivory moments are rare; the page stays dark and lets type and video carry the emotion. |

## 3. Section patterns

1. **Nav** – wordmark + four anchor links + one lime "Explore our world" pill; frosted background after scroll; burger
   overlay on mobile.
2. **Intro** – full-screen mark, `atlasio.`, fades out.
3. **Hero** – auto-cycling five-scene video background with crossfade, manual dots (01–05), "Pause motion", soundtrack
   select, scroll cue; headline `Beyond boundaries.` / lead / CTAs.
4. **Manifesto** – one oversized statement ("It is a landscape of possibilities, waiting to be connected.") with an
   italic accent word, then the studio note.
5. **Showcase** – film gallery: first tile spans full width (21:9), others 16:10, hover preview + native modal player.
6. **Expertise** – three numbered rows (Strategy / Design / Technology) that lift the number/title to the accent on hover.
7. **Wide horizon** – full-bleed second video (fire / smoke / light) with a centered statement.
8. **Footer** – CTA, fine print, credits link.

## 4. Signature effects

- **Five-scene cycle**: each scene is an absolutely positioned `<video muted playsinline loop preload="none">`; the
  active scene gets the `active` class and plays, the previous one pauses and fades out. Interval ~9 s; manual dots
  override. `paused` flag blocks playback (pause control); choosing a scene by dot resets it.
- **Intro**: opacity transition on `.intro.done`; hidden with `visibility` when done; reduced-motion skips it.
- **Reveal**: `.reveal` + IntersectionObserver adds `.visible`; reduced motion forces visible.
- **Sound**: one `<audio>` playlist at volume 0.35; compact previous / sound / next controls at the bottom right.
  Track changes preserve the sound toggle; finishing a track advances to the next, wrapping after the last.
  Autoplay is user-gated — keep the toggle honest.
- **Hover preview**: gallery tiles play their video on `mouseenter`, pause on `mouseleave`; modal uses `showModal()` and
  closes via close button + `close` event.
- **Wide section**: background video played through IntersectionObserver.

## 5. Build rules

- Standalone HTML file (doctype, charset, viewport), inline CSS + JS, Google Fonts only, no frameworks, no build step.
- Videos from CDN (Pixabay/Pexels) with `preload="none"` + programmatic src; gradient fallbacks per scene; `fetchpriority`
  on the initially active scene; `preconnect` hints for font/CDN origins.
- Media pipeline: `ffmpeg -i in.mp4 -an -vf "scale=1600:-2" -c:v libx264 -crf 28 -preset slow -movflags +faststart out.mp4`
  plus poster `ffmpeg -ss 1 -i out.mp4 -frames:v 1 -q:v 4 out.jpg`. Background loops are trimmed of audio and
  compressed; example loops ≈ 2.7 MB total.
- Accessibility: visible `:focus-visible`, `prefers-reduced-motion` (no motion, videos paused on their fallback), aria
  labels on dots/select, native dialog for film player, no horizontal scroll at 390 px.

## 6. Writing the copy

- Headline: short, one emphasized italic word in the accent (`Beyond boundaries.` → `boundaries.` in lime Sora italic).
- Lead: one line — "Designing the future through creativity and technology."
- Statements are long, calm, cinematic sentences; never bullet lists in the manifesto.
- Fictional studio: copy, prices, claims are examples; forms send nothing.

## 7. Finish checklist

- [ ] Hero cycle plays all five scenes without console errors; dots switch scenes; pause works; soundtracks switch.
- [ ] Intro fades out; reduced motion respected.
- [ ] Gallery hover preview + modal work; modal closes cleanly.
- [ ] Wide section video plays; no black frames on transition (active scene plays before fade-in).
- [ ] No horizontal scroll at 390 px; no console errors; accessible focus states.
- [ ] Videos licensed, compressed, posters, lazy-loaded.

---

### Türkçe özet

Kinoografik bir kurumsal one-page site: koyu Obsidian zemin, beş sahnelik film döngüsü (otomatik crossfade + elle
geçiş), intro markı, manifesto, film galerisi, uzmanlık ve wide horizon bölümleri, seçilebilir müzik; Space Grotesk/Sora +
Inter/Manrope tipografisi ve `#C3FF38` lime accent ile tek dosyalık, framework'süz HTML.
