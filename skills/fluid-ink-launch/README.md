# fluid-ink-launch

> Part of the [web-design-skills](../../README.md) library.

An AI skill (Claude Code / Agent Skills) for bold, experimental launch pages: a near-black page with huge tight
grotesque headlines and bright pill blocks, a **rainbow fluid-ink cursor** that splashes with a sound on click,
a **glass snow globe** hero holding the product icon, colourful hashtag pills, pinned horizontal step cards,
a cream stats panel with counters, screenshots, per-platform downloads and GitHub link cards. Motion by GSAP + ScrollTrigger.

The reference build is the real site of **STOWAWAY**, a portable offline AI on a USB stick
([live](https://smyrna-pergamum.github.io/STOWAWAY-portable-ai/)).

![Hero with fluid ink and snow globe](screenshots/01-hero.png)

| Pinned steps | Features | Numbers |
|---|---|---|
| ![](screenshots/03-steps-scrolled.png) | ![](screenshots/05-features-cards.png) | ![](screenshots/06-numbers.png) |
| **Hashtags** | **Download** | **GitHub links** |
| ![](screenshots/08-hashtags.png) | ![](screenshots/09-download.png) | ![](screenshots/10-github-links.png) |
| **Mobile hero** | **Mobile globe** | **Mobile hashtags** |
| ![](screenshots/12-mobile-hero.png) | ![](screenshots/13-mobile-globe.png) | ![](screenshots/14-mobile-hashtags.png) |

More in [`screenshots/`](screenshots) (desktop 1440×900, mobile 390×844).

## What's inside

```
fluid-ink-launch/
├── SKILL.md                    # style rules, sections, effects, checklist
├── references/components.md    # tokens, nav, hero, GSAP motion, sound, globe hookup, sections
├── example/index.html          # reference site (single file; GSAP from jsDelivr, sound and icon inline)
├── screenshots/*.png
└── scripts/screenshots.mjs     # re-create the screenshots; draws an ink stroke and a splash first
```

## Features of the example page

- WebGL2 fluid-ink cursor with rainbow colours and click splashes, idle-sleeping, skipped with reduced motion.
- Dew-drop sound on every splash and globe shake (Web Audio, random pitch), mute toggle remembered.
- Refracting snow globe with piling snow; click to shake, drag to throw; CSS fallback without WebGL2.
- GSAP: masked headline rise, hashtag pop-in, pinned horizontal steps, reveals, counters, panel morph.
- Responsive down to 390px, skip link, focus ring, `prefers-reduced-motion` respected.

## Install

```bash
/plugin marketplace add smyrna-pergamum/web-design-skills
/plugin install fluid-ink-launch@web-design-skills
```

Or copy this folder to `~/.claude/skills/fluid-ink-launch/`.

Then ask, for example:

> Make a launch page for our CLI tool with the fluid-ink-launch skill. Put our logo in the snow globe.

## Regenerate the screenshots

```bash
node scripts/screenshots.mjs example/index.html screenshots
```

## Credits and notes

- The fluid cursor and the snow globe are ported from [React Bits](https://reactbits.dev) components by David Haz,
  licensed **MIT + Commons Clause**: they may be used inside a website or app, but not sold or re-distributed as
  components. The example keeps their notice; for your own project install them from reactbits.dev.
- [GSAP](https://gsap.com) 3.13 (free, standard "no charge" license) from jsDelivr.
- Fonts: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) and
  [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (SIL Open Font License) from Google Fonts.
- Screenshots in the example are loaded from the STOWAWAY site; the icon and the sound are inlined.

## License

Code and documentation: [MIT](../../LICENSE), except the React Bits effect code inside `example/index.html`
(MIT + Commons Clause, see its header).

---

### Türkçe özet

Geliştirici araçları ve uygulama sürümleri için deneysel bir tanıtım sayfası skill'i: koyu sayfa, dev başlıklar,
parlak hap etiketler, tıklayınca sesle sıçrayan gökkuşağı akışkan mürekkep imleci, ürün ikonunu taşıyan sallanabilen
kar küresi, GSAP kaydırma animasyonları. Örnek: STOWAWAY'in gerçek sitesi.
Kurulum: `/plugin marketplace add smyrna-pergamum/web-design-skills` ve `/plugin install fluid-ink-launch@web-design-skills`.
