# sonar-serif-platform

> Part of the [web-design-skills](../../README.md) library.

An AI skill (Claude Code / Agent Skills) for developer-platform and security-product websites in a calm **API
platform** style with a **sonar** theme: a deep night ground lit by large blurred colour streaks, wireframe globe
rings, a big serif headline, pill buttons, a request panel behind a light **cited answer** card, a sticky sub-nav
beside translucent feature cards with live demo stages, a screenshot marquee, a glowing download section and a serif
FAQ. The sonar layer: the hero keeps pinging and lights contacts as echoes, a **depth sounder** sends a beam down
through the product's layers and returns findings, and optional **Web Audio** pings and echoes play behind a toggle.
Colours are taken from the product's own UI.

The reference build is the real website for **[MailSonar](https://github.com/smyrna-pergamum/mailsonar)**, a
local-first e-mail forensics and incident-response workbench, in English and Turkish. Its palette comes from the
app's dark theme (`src/nightwire.css`); every fact comes from the project's README and sources, and all demo data
is the app's synthetic BEC case (reserved `*.test` / `example.net` domains, RFC 5737 IPs).

![Hero](screenshots/01-hero.png)

| HELM flow | E-mail analysis | Correlation |
|---|---|---|
| ![](screenshots/02-helm-flow.png) | ![](screenshots/03-email-analysis.png) | ![](screenshots/04-correlation.png) |
| **Depth sounding** | **Screens** | **Download** |
| ![](screenshots/07-depth-sounding.png) | ![](screenshots/08-screens.png) | ![](screenshots/09-download.png) |
| **Turkish** | **Mobile** | **Mobile depth** |
| ![](screenshots/12-hero-tr.png) | ![](screenshots/16-mobile-hero.png) | ![](screenshots/19-mobile-depth.png) |

More in [`screenshots/`](screenshots) (desktop 1440×900, phone 390×844, reduced motion, EN/TR).

## What's inside

```
sonar-serif-platform/
├── SKILL.md                    # visual DNA, palette mapping, section patterns, interactions, copy rules, checklist
├── references/components.md    # copy-ready code: tokens, light, pills, stage, cited answer, pings, sounder, sound
├── example/index.html          # MailSonar website
├── example/assets/             # style.css, app.js, sound.js (Web Audio), i18n.js (EN/TR)
├── example/images/             # real app screenshots (synthetic case) and the app mark
├── screenshots/*.png
└── scripts/screenshots.mjs     # re-create the screenshots (headless Chrome, no dependencies)
```

## Features of the example page

- Serif hero over drifting light streaks, rotating wireframe rings and a hairline shimmer.
- Request panel with tabs (HELM skill, real EML headers, build commands), typed line by line, with copy.
- Light answer card that types a cited answer; citation tooltips show the source record.
- Sonar pings from the hero that light labelled contacts; click empty space for your own ping.
- Sticky sub-nav with scroll-spy; HELM flow diagram with a tool trace; live demos of the Received chain, the
  COR-004 kill chain, batched ingest and local-model discovery.
- Depth sounding: beam, per-layer echoes and an echo log.
- Optional sonar sound synthesised with Web Audio (off by default, remembered per visitor).
- Two-row screenshot marquee, download pills per OS, FAQ accordion, honest status footer.
- EN / TR switch; Google Fonts only; `prefers-reduced-motion` respected; no horizontal scroll at 360px.

## Install

```bash
/plugin marketplace add smyrna-pergamum/web-design-skills
/plugin install sonar-serif-platform@web-design-skills
```

Or copy this folder to `~/.claude/skills/sonar-serif-platform/`.

Then ask, for example:

> Build the website for our log-search API with the sonar-serif-platform skill, using the colours of our app.
