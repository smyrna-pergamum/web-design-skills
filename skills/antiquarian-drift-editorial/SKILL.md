---
name: antiquarian-drift-editorial
description: Build an experimental, award-site style editorial website for antiquarian booksellers, rare-book dealers, archives, libraries, auction houses, museums and other collections — old-paper and burgundy palette with brass, a tilted 3D "drift wall" of photographs that scroll past in alternating columns, a giant condensed headline over an italic serif line, a manifesto that lights up word by word, a scroll-scrubbed bento gallery that opens into one full-screen photo (GSAP Flip), a catalogue whose rows move a round loupe across a real photograph to each item, a pinned horizontal timeline of years in outlined numerals, a list of condition grades, a marquee and an enquiry form. Use when the user wants a "modern antiquarian", "experimental editorial", "secret collection" or GSAP-heavy site for old books, objects or archives, or names drift walls, scrubbed bento galleries or loupes. Produces one HTML file (GSAP + ScrollTrigger + Flip and Lenis from CDNs) with an EN/DE/TR language switch that stays readable with scripting or motion off.
---

# Antiquarian drift editorial

A collection site that feels like walking through a hidden library rather than a shop: "every book is a discovery,
not a product". Paper and burgundy carry the page, brass and huge condensed numerals give it a brutal edge, and the
motion is the experiment — a wall of photos drifting in perspective, a gallery that opens as you scroll, a loupe
that travels over a real photograph. The reference build is `example/index.html` (Atlasio, a fictional antiquarian
bookseller, EN/DE/TR). Detailed code is in `references/components.md`; `screenshots/` shows every section.

Mix to aim for: 40 % modern editorial, 25 % vintage antiquarian, 20 % brutalist type, 15 % experimental interaction.

## 1. Before designing

1. Collect the real objects: one **group photograph** of several items (the loupe and the bento finale are built on
   it), 3–6 items with **real bibliographic facts** (title, author, place, publisher, year, what is visible on the
   spine or object). Never invent editions, prices, provenance or condition grades for a real item.
2. Crop details from the group photo (spines, clasps, labels) for the catalogue and the timeline. Measure the
   position of each item in the photo (0–1 of width and height) for the loupe.
3. Gather 10–15 atmosphere photographs (reading rooms, shelves, type, bindings). Use photos the client owns or
   freely licensed ones (Wikimedia Commons with author and licence credited in the footer). Store every image
   locally next to the page.
4. Collect what is still missing (address, hours, form endpoint) and show it as visible "to be added" slots rather
   than inventing it.

## 2. Visual DNA

| Element | Rule |
|---|---|
| Ground | Old paper `#E9E1D2` for reading sections; ink `#28251F` for photo sections; burgundy `#762F38` as the "seal" ground for the timeline and footer. |
| Ink | Ink `#28251F` on paper, paper on ink and burgundy. Olive `#85877A` for hairlines and quiet text. |
| Accent | Brass `#A18A65` for the italic headline line, loupe ring and focus on dark. Burgundy is the only button colour. |
| Display type | **Cormorant Garamond** 500 (roman and italic) for headings and the manifesto. **Antonio** 600 uppercase for the giant headline line, grade letters, years, marquee and footer wordmark. |
| Body / UI type | **Inter** 400/600 for body and buttons; **IBM Plex Mono** 400/500 for records, section numbers, captions and the language switch. |
| Shapes | Square corners everywhere except the round loupe and slightly rounded drift tiles. 1px rules between rows. |
| Photos | Warm sepia treatment (`sepia(.3) saturate(.85) contrast(1.06) brightness(.92)`) under a dark scrim; full colour on hover. Film grain over the whole page. |
| Navigation | Fixed bar with `mix-blend-mode: difference`: serif wordmark left, mono section links, EN/DE/TR buttons. Links hide on phones; the language switch stays. |

## 3. Section patterns

1. **Loader** – burgundy screen, the name in giant serif rising from a mask, a mono line and a 000→100 counter, then
   a clip-path wipe upwards. Only with scripting on and motion allowed.
2. **Hero / drift wall** – full-height dark section. Behind: a perspective plane (`rotateX ≈ 22°, rotateY ≈ −18°,
   rotateZ −7°`) of 6 columns (4 on phones) of photo tiles drifting up and down in alternating directions; the
   pointer tilts the plane, a hovered tile lifts (`translateZ`) and regains colour, scroll speed boosts the drift.
   Front: a two-line headline — one Antonio uppercase line fitted to its column ("EVERY BOOK") over a brass italic
   serif line ("a discovery.") — one sentence and one burgundy button.
3. **Manifesto** – paper section, a 3–4 sentence statement in large serif with one italic word; words go from 12 %
   to full opacity as the visitor scrolls. Mono section number left, signature line below.
4. **Scrubbed bento** – dark section with a big heading, then an 8-photo bento grid that is pinned and, by scroll,
   grows until the group photograph fills the screen (GSAP Flip, `ease: expoScale(1, 5)`); a caption fades in
   at the end.
5. **Catalogue + loupe** – index rows (code, title, author, year in Antonio); hover, click or arrow keys select a
   row, the row fills with ink and a sticky round loupe glides to that item in the group photo, with its record
   (`<dl>`: record, author, imprint, on the spine, seen) and an "ask about this volume" button.
6. **Horizontal century** – burgundy, pinned; the track moves sideways: an intro panel with a giant year span
   ("105 years"), one panel per item with a huge outlined year drifting behind a cropped detail photo, an end
   line. A progress bar at the bottom. A plain vertical stack without motion.
7. **Condition grades** – paper; the five trade grades (F, VG, G, FR, P) as giant Antonio letters with name and
   meaning; a burgundy wipe fills a row on hover.
8. **Enquiry** – a marquee of category words (alternating Antonio and italic serif) above a dark form: one large
   italic serif input for the book, an e-mail field and a burgundy button. The form posts nowhere until an endpoint
   is set and says so honestly.
9. **Visit** – paper, a tall shelf photo with slow parallax beside address, hours and correspondence slots.
10. **Footer** – burgundy, links, © line, photo credits, and a giant Antonio wordmark whose letters rise in.

## 4. Signature interactions

* **Drift wall** – vanilla JS port of the idea behind React Bits *Drift Wall*: each column's tiles are cloned twice,
  the column loops at one third of its height, speed `42 px/s × (1 ± .45 random)`, multiplied by
  `1 + |Lenis velocity| × .25` (max ×13). Pointer → target tilt, eased with `0.06` lerp. Paused off-screen
  (IntersectionObserver). Reduced motion: no clones, no loop, a still tilted wall.
* **Scrubbed bento gallery** – the grid has a `--final` class with the full-screen layout; `Flip.getState()` reads
  it, `Flip.to(state, { simple: true, ease: 'expoScale(1, 5)' })` runs inside a timeline pinned to the wrapper
  (`end: '+=120%'`, `scrub: true`). Recreated on resize (debounced).
* **Loupe** – the lens is a 4:3 window with a round clip-path; the photo inside is scaled by `--z` and translated by
  `calc((0.5 / z − px) × 100 %)`, `calc((0.6506 / z − py) × 100 %)` so `(px, py)` sits in the centre. Works without
  GSAP; arrow keys move between rows.
* **Horizontal track** – `gsap.to(track, { x: -(scrollWidth − innerWidth) })` with `pin`, `scrub: 1` and
  `invalidateOnRefresh`; the outlined years use `containerAnimation` for their own parallax and each image reveals
  with a clip-path. Gated by a class on `<html>` so the CSS fallback is a vertical list.
* **Type motion** – hero characters rise with a stagger after the loader; manifesto words scrub in; section headings
  rise from 40 %; footer letters rise from below.
* **Cursor** – a small paper dot in `difference` blend that grows into a labelled circle (Open, Look, Write, Send,
  Closer, Scroll — translated) over interactive elements. Fine pointers only.
* **Smooth scroll** – Lenis (`lerp .1`) drives `ScrollTrigger.update`; in-page links scroll through Lenis.
* **Language switch** – EN/DE/TR buttons with `aria-pressed`; texts are swapped from a dictionary by `data-i18n`
  (and `data-i18n-attr="alt:key"` for attributes). After a switch the hero is re-split, the manifesto scrub is
  rebuilt, the headline is re-fitted and `ScrollTrigger.refresh()` runs. Choice order: `?lang=`, saved choice,
  browser language, English.

## 5. Build rules

* One HTML file with doctype, charset, viewport and description meta; Google Fonts (Antonio, Cormorant Garamond,
  IBM Plex Mono, Inter); GSAP 3.12+ core, ScrollTrigger and Flip, Lenis 1.1 from CDNs; images next to the page.
* All colours and fonts as tokens in `:root`. Never `transition: all`; animate only `transform`, `opacity` and
  `clip-path`.
* Content first: every word, link and image is in the HTML; with scripting off the page is complete in English,
  the loader never shows (it is gated by a `js` class) and the horizontal section is a vertical list.
* `prefers-reduced-motion`: no loader, no drift loop, no Lenis, no scrubs or pins, no cursor; the gallery caption is
  visible and the grain is still.
* Accessibility: skip link, visible focus on paper, ink and burgundy grounds, the drift wall and decorative
  numerals `aria-hidden`, alt text on every content photo (translated), split headings keep an `aria-label`,
  catalogue rows are buttons with `aria-pressed` and `aria-controls`, form errors through an `aria-live` line.
* Fit the giant headline line to its column in every language (`white-space: nowrap` + measure and scale), because
  "HER CİLT", "JEDER BAND" and "EVERY BOOK" differ in width.
* Mobile (390px): drift wall with 4 columns, single-column grids, nav links hidden, no horizontal scroll.
* Performance: drift paused off-screen, images lazy except the wall, image width ≤ 1200px (JPEG q≈80).
* Licences: photo credits (author + licence + link) in the footer. GSAP and its plugins are free under GSAP's
  standard licence; Lenis is MIT. The drift wall here is an own vanilla implementation of the idea — if you use the
  React Bits component itself, keep its MIT + Commons Clause notice.

## 6. Writing the copy

* Quiet, collector's voice: "Every book a discovery." "Open the stack." "Tell us which volume you seek."
* Book titles, authors and spine lettering stay as printed; only the surrounding words are translated.
* Sentence case for headings; uppercase only in the Antonio display line, grade letters and the marquee.
* Mark everything that is not known yet ("Address to be added") instead of making it up.

## 7. Finish checklist

- [ ] Every bibliographic fact is real and matches what the photograph shows.
- [ ] Loupe centres on the right item for every record; arrow keys work.
- [ ] All three languages complete (no missing keys), headline fits, ScrollTrigger positions correct after a switch.
- [ ] Page complete with scripting off and with reduced motion on.
- [ ] No horizontal scroll at 390px; nav fits on small phones.
- [ ] Photo credits complete in the footer; form says plainly that nothing was sent while no endpoint is set.
- [ ] Screenshots at 1440×900 and 390×844 (`node scripts/screenshots.mjs example/index.html screenshots`).
