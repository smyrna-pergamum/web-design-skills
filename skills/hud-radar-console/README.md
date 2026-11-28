# hud-radar-console

> Part of the [web-design-skills](../../README.md) library.

An AI skill (Claude Code / Agent Skills) for security, monitoring and threat-intelligence product websites styled as a
**sci-fi HUD console**: a night-navy field lit from the right, cyan instrument lines, one orange signal colour, a masked
grid with scanlines, corner brackets, chamfered panels with a glowing orange tick and mono system labels. Its signature
is a **radar that actually finds things**: the sweep lights demo contacts and logs them in a live contact feed.

The reference build is the real website for **[DarkWatch AI](https://github.com/smyrna-pergamum/darkwatch-ai)**, an
open-source, self-hosted darknet monitoring and threat-intelligence platform, in English and Turkish. Every fact on it
comes from the project's README, changelog and source code (the risk gauge uses the platform's own formula); demo
findings use a fictional organisation and are labelled as such.

![Hero](screenshots/01-hero.png)

| Pipeline | Dry run | Console |
|---|---|---|
| ![](screenshots/02-pipeline.png) | ![](screenshots/03-dry-run.png) | ![](screenshots/04-console.png) |
| **Risk gauge** | **Evidence chain** | **Capabilities** |
| ![](screenshots/05-risk-gauge.png) | ![](screenshots/06-evidence-tampered.png) | ![](screenshots/07-capabilities.png) |
| **Turkish** | **Mobile** | **Mobile dry run** |
| ![](screenshots/11-hero-tr.png) | ![](screenshots/14-mobile-hero.png) | ![](screenshots/15-mobile-dry-run.png) |

More in [`screenshots/`](screenshots) (desktop 1440×900, phone 390×844, reduced motion, EN/TR).

## What's inside

```
hud-radar-console/
├── SKILL.md                    # visual DNA, section patterns, signature interactions, copy rules, checklist
├── references/components.md    # copy-ready code: tokens, atoms, radar + feed, reveal, terminal, gauge, chain, tabs
├── example/index.html          # DarkWatch AI website
├── example/assets/             # style.css, app.js (no dependencies), i18n.js (EN/TR)
├── example/images/             # real dashboard screenshots (demo data)
├── screenshots/*.png
└── scripts/screenshots.mjs     # re-create the screenshots (headless Chrome, no dependencies)
```

## Features of the example page

- Hero with a kicker chip, two-tone headline, three chamfered step cards, an orange cut-corner button and a mono meta row.
- SVG radar: six rotating rings, a pulsing core and a JS-driven sweep that flashes demo contacts and logs them in a feed.
- Pipeline with diamond nodes and a travelling packet; panels "power on" with a short flicker as they scroll in.
- A simulated scan terminal that types a full run (Tor check, intel sources, IOCs, AI, class, risk, alert, evidence).
- Dashboard screenshot console with tabs and a scanning band.
- Explainable risk gauge with the platform's real weights; factors listed with their points.
- Hash-chained evidence blocks (real SHA-256 in the browser): tamper with one entry and verify the chain.
- Capability tiles, local-model chips with a start-up readout, quick-start tabs with copy, a responsible-use panel.
- EN / TR switch remembered per visitor; Google Fonts only; `prefers-reduced-motion` respected; no horizontal scroll at 360px.

## Install

```bash
/plugin marketplace add smyrna-pergamum/web-design-skills
/plugin install hud-radar-console@web-design-skills
```

Or copy this folder to `~/.claude/skills/hud-radar-console/`.

Then ask, for example:

> Build the website for our attack-surface monitoring tool with the hud-radar-console skill.
