# constellation-velvet-academy

> Part of the [web-design-skills](../../README.md) library.

An AI skill (Claude Code / Agent Skills) for learning academies, course catalogues and training portals in a
**constellation on black velvet** style: pure black (plus a paper-white light theme), whisper-thin Inter, one amber
label colour, uppercase violet pill buttons, and a turning sphere of tiny coloured triangles that shies away from
the pointer. It ships a complete, quiet gamification loop: XP, levels and ranks, a streak, badges, a searchable
catalogue with topic and level chips, category-tinted course covers, course sheets with a case study, quizzes with
instant feedback and a certificate that unlocks at 100 %.

The style comes from a real cybersecurity awareness academy. The reference build in `example/` uses **new,
fictional content** so it works as a template: **Lumen AI Literacy Academy**, ten short courses on how language
models work, prompting, verification, privacy and agents, in English and Turkish.

![Hero](screenshots/01-hero.png)

| Catalogue | Course cards | Course sheet |
|---|---|---|
| ![](screenshots/03-catalog.png) | ![](screenshots/04-cards.png) | ![](screenshots/06-course-sheet.png) |
| **Quiz** | **Progress and badges** | **Certificate** |
| ![](screenshots/07-quiz-feedback.png) | ![](screenshots/09-progress-earned.png) | ![](screenshots/11-certificate.png) |
| **Light theme** | **Turkish** | **Mobile** |
| ![](screenshots/12-light-hero.png) | ![](screenshots/15-catalog-tr.png) | ![](screenshots/17-mobile-hero.png) |

More in [`screenshots/`](screenshots) (desktop 1440×900, phone 390×844, light/dark, EN/TR, reduced motion).

## What's inside

```
constellation-velvet-academy/
├── SKILL.md                    # visual DNA, section patterns, learning loop, build and copy rules, checklist
├── references/components.md    # copy-ready code: tokens, constellation, covers, chips, cards, quiz, state, dialogs
├── example/index.html          # Lumen AI Literacy Academy (fictional demo)
├── example/assets/             # style.css, data.js (courses), i18n.js (EN/TR UI), app.js (no dependencies)
├── screenshots/*.png
└── scripts/screenshots.mjs     # re-create the screenshots (headless Chrome, no dependencies)
```

## Features of the example page

- Constellation hero: 520 triangles on a rotating sphere with depth, pointer repulsion and twinkling ambient stars.
- Progress panel with XP, level and rank, streak, counters and eight badges with tooltips.
- Catalogue with instant search (`/` to focus), duration filter, sort, topic and level chips with counts.
- Course cards with seeded triangle covers, line icons, XP, level and a complete toggle.
- Course sheet with chapters and a case study; quiz with shuffled options, explanations and a score screen.
- Certificate that unlocks after every course and every quiz at 100 %; toasts for completions and badges.
- EN / TR and light / dark, stored in the browser; Google Fonts only; reduced motion respected; no horizontal scroll.

## Install

```bash
/plugin marketplace add smyrna-pergamum/web-design-skills
/plugin install constellation-velvet-academy@web-design-skills
```

Or copy this folder to `~/.claude/skills/constellation-velvet-academy/`.

Then ask, for example:

> Build our onboarding academy with the constellation-velvet-academy skill: 12 courses, quizzes and badges.
