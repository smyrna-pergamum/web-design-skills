# antiquarian-drift-editorial

> Part of the [web-design-skills](../../README.md) library.

An AI skill (Claude Code / Agent Skills) for experimental, award-site style editorial websites for rare-book dealers,
antiquarian booksellers, archives, libraries and collections: **old paper, burgundy and brass**, a tilted **3D drift
wall** of photographs, a giant condensed headline over an italic serif line, a manifesto that lights up word by word,
a **scrubbed bento gallery** that opens into one full-screen photo (GSAP Flip), a catalogue whose rows move a round
**loupe** across a real photograph, a pinned **horizontal timeline** of outlined years, condition grades, a marquee and
an enquiry form. Smooth scroll by Lenis, motion by GSAP + ScrollTrigger + Flip. **English, German and Turkish.**

The reference build is **Atlasio**, a fictional antiquarian bookseller ("Every book a discovery").

![Hero with the drift wall](screenshots/01-hero.png)

| Scrubbed bento | Opened stack | Catalogue loupe |
|---|---|---|
| ![](screenshots/03-bento-grid.png) | ![](screenshots/04-bento-open.png) | ![](screenshots/05-catalogue.png) |
| **Horizontal century** | **Condition grades** | **Enquiry** |
| ![](screenshots/07-century-years.png) | ![](screenshots/08-grades.png) | ![](screenshots/09-ask.png) |
| **German** | **Turkish** | **Footer** |
| ![](screenshots/11-hero-de.png) | ![](screenshots/12-hero-tr.png) | ![](screenshots/10-footer.png) |

| Mobile hero | Mobile catalogue | Mobile century |
|---|---|---|
| ![](screenshots/13-mobile-hero.png) | ![](screenshots/14-mobile-catalogue.png) | ![](screenshots/15-mobile-century.png) |

More in [`screenshots/`](screenshots) (desktop 1440×900, mobile 390×844).

## What's inside

```
antiquarian-drift-editorial/
├── SKILL.md                    # style rules, sections, interactions, checklist
├── references/components.md    # tokens, drift wall, bento Flip, loupe, horizontal track, i18n
├── example/index.html          # reference site (single file; GSAP, Flip, Lenis from CDNs)
├── example/images/             # the stack photo, its crops and credited Wikimedia photos
├── screenshots/*.png
└── scripts/screenshots.mjs     # re-create the screenshots (Node 22+, Chrome, network for the CDNs)
```

## Features of the example page

- Loader with a counter and a clip-path wipe, then a character-split headline rising in.
- Drift wall: 6 perspective columns drifting in alternating directions, pointer tilt, hover lift, scroll-speed boost.
- Manifesto scrubbed word by word; scrubbed bento gallery opening into the group photograph.
- Catalogue rows (hover, click, arrow keys) steering a round brass loupe over the photo, with full records.
- Pinned horizontal timeline with outlined parallax years, clip-path image reveals and a progress bar.
- Condition grades with burgundy hover wipes, marquee, an honest enquiry form, visit slots, giant footer wordmark.
- EN / DE / TR switch (`?lang=`, saved choice or browser language); hero, manifesto and triggers rebuild on switch.
- Complete without scripting (English, vertical timeline) and with reduced motion (no loops, pins or scrubs).

## Credits

Photographs: the book stack and its crops are the author's; the others are from Wikimedia Commons and credited in
the footer of the example with author and licence. The bento layout follows GSAP's *Scrubbed Bento Gallery* demo;
the drift wall is an own vanilla implementation of the idea behind React Bits' *Drift Wall*. GSAP is free under
GSAP's standard licence; Lenis is MIT.

Check the translations after editing:

```bash
node -e "global.window={};eval(require('fs').readFileSync('example/index.html','utf8').match(/window\.ATLASIO_I18N = [\s\S]*?\n};/)[0]);const D=window.ATLASIO_I18N;for(const l in D)console.log(l,Object.keys(D.en).filter(k=>!(k in D[l])))"
```
