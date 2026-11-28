---
name: hud-radar-console
description: Security, monitoring and threat-intelligence product websites styled as a sci-fi HUD console — night-navy radial ground, cyan instrument lines and one orange signal colour, a masked 44px grid with scanlines, cyan/orange corner brackets around each stage, chamfered (cut-corner) panels with a glowing orange tick, uppercase mono kickers with a blinking status dot, and an orange gradient cut-corner button. Its signature is an SVG radar of rotating dashed rings whose sweep lights demo "contacts" and logs them in a live contact feed; it also ships a simulated scan terminal, a screenshot console with tabs and a scanning line, an explainable risk gauge that recomputes from toggles, a hash-chained evidence block row you can tamper with and verify, capability tiles, quick-start tabs with copy and a responsible-use warning panel. Use for SOC, audit, pentest, darknet or attack-surface monitoring, SIEM, OSINT, compliance-check or security-assessment products, when the user asks for a "HUD", "radar", "command centre", "cyber console" or cyan-and-orange security look, or wants a site restyled in this way. Produces one HTML page with a separate CSS file, a dependency-free script and an EN/TR dictionary; Google Fonts only, no other CDN.
---

# HUD radar console

The site is an instrument panel. Everything sits on a deep navy field lit from the right, framed by corner brackets,
crossed by a faint grid and scanlines. Cyan draws the instruments (lines, labels, borders); orange is the signal
(the one word in the headline, codes, the primary button, ticks on panels, anything that needs a decision). The hero
is a radar that keeps sweeping and actually "finds" things. It suits products whose job is watching, scanning,
checking or scoring: it should feel calm, precise and switched on, never like a hacker movie.

The reference build is `example/index.html`, the real website for **DarkWatch AI** (open-source darknet monitoring,
EN/TR) with the app's real dashboard screenshots in `example/images/`. Detailed code is in
`references/components.md`; `screenshots/` shows every section at 1440×900 and the phone layout at 390×844.

If the user names a reference site, take its *style* only: never its logo, product names, copy or images.

## 1. Before designing

1. Read the product's own sources: README, feature table, changelog, responsible-use or legal notes, and any scoring
   or classification code. Every number on the page (sources, classes, weights, versions) must come from them.
2. Find the **pipeline**: 3–5 verbs that describe what the product does in order (collect → understand → investigate…).
   They become the three hero step cards and the pipeline section.
3. Find one **explainable number** (risk score, audit score, coverage) and its real formula. The risk gauge must use
   the same terms; name the source file under the gauge. If there is no real formula, drop the section.
4. Find what the product **must not do** (scope, legality, audit status). It goes into the warning panel, near the end,
   in plain words. Security tools without this panel look irresponsible.
5. Collect real dashboard screenshots (1440×900 PNG/WebP). Mark them "shown with demo data" when they are.
6. Demo content (radar contacts, terminal lines) uses a **fictional organisation** (ACME Corp, example.com) and says so
   next to it. Never show real victims, real leaked data or real people.

## 2. Visual DNA

| Element | Rule |
|---|---|
| Ground | `#04080d`, with `radial-gradient(ellipse at 72% 48%, #0e2434, #071421 38%, #04080d 78%)` on the hero; alternate sections fade to `#071421` in the middle. Dark only. |
| Grid | 1px cyan lines at 7% alpha every 44px, masked with `radial-gradient(ellipse at 65% 50%, #000 25%, transparent 78%)`; scanlines `repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 1px, transparent 1px 3px)` over the hero. |
| Instruments | Cyan `#22d3ee`: borders at 28% alpha (`rgba(34,211,238,.28)`), kicker text, labels, focus ring, glows (`drop-shadow(0 0 5px rgba(34,211,238,.85))`). |
| Signal | Orange `#ff7a18` (light `#ffc06b`, deep `#ff4d00`): headline second line, step codes, panel ticks, the primary button, outer radar ring. Max one orange element per eye-span. |
| Text | Headings `#fff` with a faint cyan text-shadow; body `#e6f6ff`; muted `#8eb0c2`; dim `#5b7b8c`. |
| Status | Critical `#ff4d5e`, high = orange, medium = light orange, low = cyan, ok `#34e3a4`. Only for real states. |
| Display type | **Manrope** 800, `letter-spacing:-.015em`, line-height 1.04; second line in orange on its own line (`span{display:block}`). |
| Mono | **Fira Code** 11–13px, uppercase, `letter-spacing:.12–.18em` for kickers (`SEC-03 // CONSOLE`), codes (`01`), readouts, terminal. |
| Shapes | No radius anywhere. Panels cut two corners with `clip-path` (top-right and bottom-left, 14px). Buttons cut the other two (top-left, bottom-right, 16px). Diamond nodes (rotated squares). |
| Frames | Each hero/footer gets corner brackets 18px in: 40×2px cyan at the top corners, orange at the bottom corners. |
| Buttons | Primary: 56–60px tall, uppercase 700, `letter-spacing:.16em`, dark ink `#140900` on `linear-gradient(90deg,#ffc06b,#ff7a18 45%,#ff4d00)`, orange drop-shadow glow, arrow slides 4px on hover. Secondary: 44px, 1px cyan border, 6% cyan fill, glow on hover; orange variant for warnings. |

## 3. Section patterns

1. **Top bar** – sticky, 68px, 82% navy with blur. Radar mark + name + mono version; nav links in muted → cyan; three
   mono status pills with green dots (`TOR`, `AI`, `SCHED` — use the product's own subsystems); EN/TR switch. Below
   1080px: menu button with `aria-expanded`, nav drops down.
2. **Hero** (min 100vh − bar) – two columns 1.05fr / .95fr. Left: kicker chip with blinking dot (`NAME · vX · STATUS`),
   two-line headline (white + orange), lead with the user's key word in bold, three **chamfered step cards**
   (`01` code, title, one-line text), primary + secondary buttons, mono meta row (`MIT · Python 3.10+ · OS…`). Right:
   the **radar** (§4) with a small **contact feed** panel overlapping its bottom-right corner.
3. **Pipeline** – kicker `SEC-01 // PIPELINE`, headline with an orange `<em>`, five chamfered cards on a cyan→orange
   line with diamond nodes and a travelling orange packet.
4. **Dry run** – a form (watch term, mode select, primary button, honest note "simulation in your browser, nothing is
   sent") beside a **terminal panel** that types a scripted run line by line: boot, intel, crawl, match, IOC, AI,
   class, risk, alert, evidence, done. Colours: cyan system lines, white matches, orange classes, red verdict.
5. **Console** – tab chips (mono, uppercase; selected = orange) over a chamfered frame holding the real screenshot with a
   cyan scanning band; caption = bold screen name + one line + "shown with demo data".
6. **Risk gauge** – left: controls (segmented severity buttons in their status colours, selects, a range, a switch).
   Right: an SVG ring gauge with the score and level in the level colour, and the factor list (`label …… +pts`).
   Source file in mono under it.
7. **Evidence chain** – four solid chamfered blocks on a dashed cyan line, each with code, action, record, prev hash,
   hash. Buttons "Tamper with entry 02" (orange) and "Verify chain" (cyan); verified blocks turn green, broken ones red
   with a struck-through hash; a mono verdict line.
8. **Capabilities** – auto-fill grid (min 260px) of chamfered tiles: orange code, title, one sentence from the README.
9. **Local-first / models** – headline + chips of supported engines on the left; a mono "start-up order" readout panel
   on the right (`[1] database ......... ok`).
10. **Quick start** – one panel with tabs (bundle / source / Docker), numbered steps or a `pre` block with a copy button.
11. **Responsible use** – orange warning panel with a 3px orange left border: one bold sentence and 3–4 bullets.
12. **Footer** – corner brackets, mark + one-line description, two-column link list, mono signature line
    (`SYS // NAME VERSION · passive, authorised, defensive use only`).

## 4. Signature interactions

* **Radar sweep that finds things** – SVG 400×400: outer orange dashed ring (60s), cyan tick ring (40s reverse), cyan
  dashed ring (24s), dotted ring, solid orange ring, fast orange inner ring (12s reverse), crosshair lines, four
  orange edge marks, a pulsing radial core and four mono labels. A `conic-gradient` disc is rotated from JS (6s period)
  so the code knows the angle. Demo contacts sit at `{angle, radius}`; when the leading edge passes one it flashes
  (`opacity 1`, ring burst) and fades over 1.8s, and a line is prepended to the contact feed (`CRIT ransomware.live ·
  'ACME Corp' listed`, max 4 lines). Pause when off-screen. Reduced motion: no rotation, all contacts shown, feed full.
* **Power-on reveal** – panels enter with a short stepped opacity flicker (0.2 → 0.9 → 0.3 → 1) and a 14px rise,
  staggered 90ms. Reduced motion: shown at once.
* **Boot log** – once per session, a 1-second full-screen mono log (`[ok] database`, `[ok] tor · exit verified` …)
  fades out. Skipped with reduced motion or blocked storage.
* **Typed terminal** – lines appear every 260ms via `textContent` (user input is never put into `innerHTML`); the
  input is validated with a strict pattern and a max length.
* **Explainable gauge** – any control change recomputes the score with the product's real formula, animates
  `stroke-dashoffset`, recolours by level and rewrites the factor list.
* **Tamper and verify** – entries are hashed with `crypto.subtle` SHA-256 (each hash includes the previous one);
  tampering edits one record; verification recomputes and marks every block from the first mismatch on.
* **Scanning screenshot** – an 80px cyan gradient band moves down the screenshot every 4s.

## 5. Build rules

* Files: `index.html`, `assets/style.css`, `assets/app.js`, `assets/i18n.js`, `images/`. No framework, no CDN except
  Google Fonts (Manrope 400–800, Fira Code 400–700). Works from `file://` and GitHub Pages.
* All colours are CSS custom properties on `:root` (`--bg`, `--c`, `--o`, `--tx`, `--mu` …); chamfer size `--cut`.
* Accessibility: skip link; one `h1`; the radar is `role="img"` with a label, the SVG `aria-hidden`; tabs with
  `role="tab"`, `aria-selected` and arrow keys; terminal and gauge in `aria-live="polite"`; focus ring 2px cyan;
  contrast: orange never for small body text on its own.
* Responsive: ≥1080px full bar; 900–1079px menu button, pipeline 2 columns; <900px one column, radar above the copy at
  min(64vw, 260px), contact feed hidden; <600px steps, pipeline and chain one column, full-width primary button,
  brackets 10px in. No horizontal scroll at 360px.
* `prefers-reduced-motion`: every animation and transition off; content fully visible.
* Storage only for the language choice and the boot-once flag, always in `try/catch`.

## 6. Writing the copy

* Plain and checkable: "Tells you when your domains, brands, e-mail addresses or other assets show up."
* Headlines: a short white statement + an orange turn ("Know when your data / surfaces in the dark.").
* Kickers are system labels, not slogans: `SEC-04 // RISK 0–100`.
* No fear marketing ("hackers are coming"), no "military-grade", no invented customer counts or detection rates.
* Every demo has a visible "demo / fictional / simulation" note. State legal scope and audit status.
* Translate every string, including those written by JS (tabs, captions, verdicts, feed lines).

## 7. Finish checklist

- [ ] Every number and feature traces to the product's README, code or changelog; demo data is labelled fictional.
- [ ] The risk formula matches the product's code; its file is named under the gauge.
- [ ] Radar sweep and feed stay in sync; nothing animates with reduced motion; radar pauses off-screen.
- [ ] Terminal uses `textContent` only; input has a pattern and max length; nothing is sent over the network.
- [ ] Tabs, menu, segmented buttons, copy buttons work by keyboard; focus is visible.
- [ ] EN/TR switch changes every visible string; `<html lang>` updates.
- [ ] No horizontal scroll at 360/390px; the radar never covers the buttons.
- [ ] Screenshots at 1440×900 and 390×844 (`node scripts/screenshots.mjs example/index.html screenshots`).
