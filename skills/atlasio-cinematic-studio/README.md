# atlasio-cinematic-studio

> Part of the [web-design-skills](../../README.md) library.

An AI agent skill (Agent Skills / `SKILL.md` format) for cinematic one-page websites: an independent
strategy / design / technology studio presented as a cinematic brand — "Beyond boundaries." The reference build is
**Atlasio**, a fictional studio, in English.

![Atlasio hero — five-scene film cycle](screenshots/01-hero.png)

## The idea

The studio is the horizon. Visitors are taken through five moving perspectives — golden hour, fog, silhouette, night,
light — through a full-viewport film cycle that crossfades on an auto-cycle and answers to manual scene choice, before
landing on the idea that the future is a beginning.

## What's inside

```
atlasio-cinematic-studio/
├── SKILL.md                    # style rules, visual DNA, sections, effects, build rules, checklist
├── references/components.md    # copy-ready code: intro, hero scenes, controls, sound, gallery, modal, reveal
├── example/index.html          # reference site (single file, no libraries, CDN films + music)
├── screenshots/*.png
└── scripts/screenshots.mjs     # re-create the screenshots (Node 22+, Chrome; serves the example locally)
```

## Features of the example page

- Full-viewport hero with a five-scene video cycle (crossfade, ~9 s auto, manual dots, pause motion, soundtrack).
- Intro overlay with the "atlasio." mark.
- Manifesto with one oversized italic-accent statement.
- Film showcase: full-width first tile + hover preview + native modal player.
- Expertise rows (Strategy / Design / Technology) and wide-horizon section with a fire / smoke video.
- Footer with CTA, fine print and media credits.
- Responsive down to 390 px; respects `prefers-reduced-motion`.

## Install

The skill is a plain folder with a `SKILL.md`, so it works with any agent that reads the Agent Skills format, and can be
pasted into agents that don't. See the [main README](../../README.md#install) for every option.

```bash
# Claude Code (2.1.275+ in one step)
/plugin install atlasio-cinematic-studio --marketplace smyrna-pergamum/web-design-skills

# Claude Code (older versions)
/plugin marketplace add smyrna-pergamum/web-design-skills
/plugin install atlasio-cinematic-studio@web-design-skills
```

Then ask, for example:

> Build our design studio's one-page site with the atlasio-cinematic-studio skill. Five film scenes, dark Obsidian
> palette with lime accent, no frameworks.

## Regenerate the screenshots

```bash
node scripts/screenshots.mjs example screenshots
```

## Credits and notes

- **Atlasio is fictional.** Copy, prices and claims are examples written for this template; the demo forms send nothing.
- Video loops: royalty-free stock clips (Pixabay and Pexels licences) supplied by the repository owner, trimmed of
  audio and compressed. Music: Pixabay cinematic + atmospheric tracks via CDN.
- Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk),
  [Sora](https://fonts.google.com/specimen/Sora) and [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts.

## License

Code and documentation: [MIT](../../LICENSE). Media: see the credits above.

---

### Türkçe özet

Kinoografik bir kurumsal one-page site skill'i: koyu Obsidian zeminli, beş sahnelik film döngüsü (otomatik
crossfade, elle gezinme, hareket durdurma, ses seçimi), intro markı, manifesto, film galerisi, uzmanlık ve wide
horizon bölümleri; Space Grotesk/Sora + Inter/Manrope tipografisi ve `#C3FF38` lime accent. Tek dosyalık, framework'süz,
CDN üzerinden giden video/müzik.
