# reeded-glass-desktop

> Part of the [web-design-skills](../../README.md) library.

An AI skill (Claude Code / Agent Skills) for product websites of desktop apps, theme studios, wallpaper and widget
tools in an experimental **Glass Morphism** style. The whole page is a pane of glass over a live desktop: a fixed
**WebGL** backdrop plays a looping video through **reeded glass** that slowly flows, and a clear **glass lens**
follows the pointer, bending the picture with colour fringes at its rim. Scrolling frosts the glass. Every section is
a frosted pane holding the real product: an app-window capture, looping clips, a type wall, pill lists, a photo
mosaic and a live silhouette clock. A rainbow-edged cursor and one lime action colour finish it.

The reference build is the real website for **[SPINNAKER](https://github.com/smyrna-pergamum/SPINNAKER-windows-themes)**,
a free Windows 11 theme studio ([live site](https://smyrna-pergamum.github.io/SPINNAKER-windows-themes/)). Every
count comes from the app's code; the clips and cat photos are from Pexels and credited in the footer.

![Hero](screenshots/01-hero.png)

| Studio | Themes | Wallpapers |
|---|---|---|
| ![](screenshots/02-studio.png) | ![](screenshots/03-themes.png) | ![](screenshots/04-wallpapers.png) |
| **Widgets** | **Street Cats** | **Taskbar** |
| ![](screenshots/05-widgets.png) | ![](screenshots/06-cats.png) | ![](screenshots/07-taskbar.png) |
| **Reduced motion** | **Mobile** | **Mobile cats** |
| ![](screenshots/11-reduced-motion.png) | ![](screenshots/12-mobile-hero.png) | ![](screenshots/14-mobile-cats.png) |

More in [`screenshots/`](screenshots) (desktop 1440×900, phone 390×844, reduced motion).

## What's inside

```
reeded-glass-desktop/
├── SKILL.md                    # visual DNA, section patterns, motion, build and copy rules, checklist
├── references/components.md    # copy-ready code: tokens, backdrop, shader, video texture, panes, cursor, clock
├── example/index.html          # SPINNAKER website
├── example/tokens.css, base.css, styles.css, glass.js
├── example/media/              # app capture, compressed clips with posters, cat photos, cursor SVGs
├── screenshots/*.png
└── scripts/screenshots.mjs     # re-create the screenshots (headless Chrome, local HTTP server, no dependencies)
```

## Use it

Ask your agent for a "glassmorphism", "frosted glass", "liquid glass" or "experimental WebGL" product site, or name
the skill: *"Build a site for my app with the reeded-glass-desktop skill."* Give it a capture of your app window (not
your whole screen), a dark looping clip for the backdrop and your real numbers.

## Licence

Code: MIT. The example's clips and photos are from Pexels under the Pexels License; the app capture belongs to
SPINNAKER (MIT).
