# paper-deck-product-tour

> Part of the [web-design-skills](../../README.md) library.

An AI skill (Claude Code / Agent Skills) for product websites told as a **full-screen slide deck made of paper**: one
wheel turn, key press or swipe per slide, light and colour slides alternating, white document pages with coloured top
edges flying in from the corners, real screenshots on paper sheets with a torn note on top, floating outline shapes in
the product's module colours, a typing AI bubble, a fan of phones and a book-cover download slide. On phones the deck
becomes an ordinary scrolling page.

The reference build is the real website for **[Office Werkstatt](https://github.com/smyrna-pergamum/office-werkstatt)**,
an open-source office suite that works fully offline (Word, Excel, Slide, Note, Draw, PDF, Design, Form and AI
Werkzeug), in English, German and Turkish. Every fact on it comes from the app's README and release notes.

![Hero](screenshots/01-hero.png)

| Belief | All modules | Sheet + torn note |
|---|---|---|
| ![](screenshots/02-belief-panel.png) | ![](screenshots/03-flying-pages.png) | ![](screenshots/04-sheet-torn-paper.png) |
| **Design** | **AI bubble** | **Offline stamp** |
| ![](screenshots/05-design-sheet.png) | ![](screenshots/06-agent-bubble.png) | ![](screenshots/07-paper-stack-stamp.png) |
| **Phones** | **Platforms** | **Download** |
| ![](screenshots/08-phone-fan.png) | ![](screenshots/09-platform-cards.png) | ![](screenshots/10-download-cover.png) |

More in [`screenshots/`](screenshots) (desktop 1440×900, phone 390×844, EN/DE/TR).

## What's inside

```
paper-deck-product-tour/
├── SKILL.md                    # style rules, slide patterns, the deck engine, copy rules, checklist
├── references/components.md    # copy-ready code: tokens, slide engine, pages, sheets, shapes, bubble, phones, cover
├── example/index.html          # Office Werkstatt site
├── example/site/               # style.css, app.js (no dependencies), logo, bundled Inter + Lora fonts
├── example/*.png, mobile/*.jpg # real app screenshots
├── screenshots/*.png
└── scripts/screenshots.mjs     # re-create the screenshots (headless Chrome, no dependencies)
```

## Features of the example page

- Ten slides: hero, belief, nine modules, write & calculate, design & present, AI agent, offline, Android, platforms,
  download.
- Wheel, arrow keys, Page/space, Home/End, swipe and a dot rail; one gesture moves exactly one slide.
- Top bar and dots switch between dark and light ink with each slide.
- A self-drawing hexagon loader, floating outline shapes, a typing assistant bubble and staggered entrances.
- EN / DE / TR switch remembered per visitor; English stays in the HTML.
- No CDN, no framework, no build: works offline and from `file://`. `prefers-reduced-motion` respected.

## Install

```bash
/plugin marketplace add smyrna-pergamum/web-design-skills
/plugin install paper-deck-product-tour@web-design-skills
```

Or copy this folder to `~/.claude/skills/paper-deck-product-tour/`.

Then ask, for example:

> Build a product tour site for our note-taking app with the paper-deck-product-tour skill. Use the screenshots in
> `docs/` and the features from the README.

## Regenerate the screenshots

```bash
node scripts/screenshots.mjs example/index.html screenshots
```

## Updating the Office Werkstatt site for a new release

Change the badge on the Android slide (`mob.new`), the version on the cover (`.ver`) and any new platforms in the perks
list and the platform cards, using the notes on [GitHub Releases](https://github.com/smyrna-pergamum/office-werkstatt/releases).
The live site is published from the app repository's `docs/` folder at
<https://smyrna-pergamum.github.io/office-werkstatt/>.

## Credits and notes

- Content, logo and screenshots are from the [Office Werkstatt](https://github.com/smyrna-pergamum/office-werkstatt)
  repository (MIT). Documents shown in the screenshots are sample files.
- Fonts: [Inter](https://rsms.me/inter/) and [Lora](https://fonts.google.com/specimen/Lora) (SIL Open Font License),
  bundled from Fontsource; see `example/site/fonts/LICENSE.txt`.

## License

[MIT](../../LICENSE).

---

### Türkçe özet

Ürün sitelerini **kâğıttan bir slayt sunumu** gibi anlatan web tasarım skill'i: her tekerlek hareketi, tuş veya
kaydırma bir slayt; açık ve renkli slaytlar sırayla gelir. Köşelerden uçarak gelen renkli kenarlı belge sayfaları, gerçek
ekran görüntülü kâğıt sayfalar ve üstlerinde yırtık not kâğıdı, modül renklerinde süzülen çizgi şekiller, yazı yazan
yapay zekâ balonu, telefon yelpazesi ve kitap kapağı şeklinde indirme slaytı. Telefonda normal kaydırılan sayfaya
dönüşür. Örnek site, gerçek **Office Werkstatt** sitesidir (EN/DE/TR). Kurulum:
`/plugin marketplace add smyrna-pergamum/web-design-skills` ve `/plugin install paper-deck-product-tour@web-design-skills`.
