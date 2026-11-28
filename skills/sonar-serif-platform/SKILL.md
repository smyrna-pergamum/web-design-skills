---
name: sonar-serif-platform
description: Developer-platform and security-product websites in a calm "API platform" style with a sonar theme — a deep night ground lit by large blurred colour streaks, faint wireframe globe rings, a large serif display headline, pill buttons, a request panel with tabs behind a light "cited answer" card whose numbered citations show the source record, a sticky left sub-nav beside translucent feature cards with dark inner demo stages, a screenshot marquee, a glowing download call-to-action and a serif FAQ. Its signature is sonar: pings that leave the hero and light up "contacts" as echoes, a depth-sounding chart that sends a beam down through layers and returns findings, echo-waveform dividers, and optional Web Audio ping and echo sounds behind a toggle. Colours come from the product's own UI tokens. Use for e-mail security, forensics, DFIR, threat detection, observability, search, AI-agent or API products, when the user wants an "API platform", "developer platform", "Perplexity-like", "sonar", "radar ping" or "dark serif" look, or wants an existing site restyled this way. Produces one HTML page with a CSS file, a dependency-free script, a Web Audio sound module and an EN/TR dictionary; Google Fonts only.
---

# Sonar serif platform

The page reads like a modern API platform: quiet, editorial, confident. A big serif headline sits on a dark ground
that is lit, not decorated: two or three huge blurred light streaks drift slowly behind faint wireframe rings. All
controls are pills. The product is explained by **showing its output**: a request panel and, in front of it, a light
answer card that cites its evidence. The sonar layer turns the theme into interaction: the hero keeps pinging and
"finds" contacts, and one section sounds the product's data layer by layer.

The reference build is `example/index.html`, the real website for **MailSonar** (local-first e-mail forensics,
EN/TR) with the app's real screenshots in `example/images/`. Detailed code is in `references/components.md`;
`screenshots/` shows every section at 1440×900 and the phone layout at 390×844.

If the user names a reference site, take its *layout and rhythm* only: never its logo, product names, copy, customer
logos or images. **Colours come from the product being presented** (§2).

## 1. Before designing

1. Read the product's README, changelog, limits and security notes. Every number, format, rule ID and version on the
   page must come from them.
2. **Find the product's UI tokens** (its CSS variables, theme file or logo). Map them to the site tokens in §2. If
   the product has no UI, use the default palette below.
3. Find **one real output** that can be shown as a cited answer: an AI answer with evidence IDs, a search result
   with sources, a report summary. Its citations must point to real record types or files of the product.
4. Find the **layers** the product looks through (for MailSonar: surface → headers → Received chain → URLs →
   attachments → account). They become the depth sounder. 4–6 layers; each needs a real finding.
5. Demo data comes from the product's synthetic sample case or uses reserved names (`*.test`, `example.net`,
   RFC 5737 IPs `192.0.2.x`, `198.51.100.x`, `203.0.113.x`). Label it "synthetic" next to it.
6. Collect real screenshots for the marquee and say under them what data they show.

## 2. Visual DNA

| Element | Rule |
|---|---|
| Ground | The product's darkest background (`--bg`, MailSonar `#080d17`). Inner demo stages one step lighter (`--bg-2`), solid cards = the product's panel colour (`#101a29`). Dark only. |
| Light | 3–4 blurred ellipses (`filter: blur(56px)`, `mix-blend-mode: screen`), 30–60vw wide, 5–12vw tall, slightly rotated, drifting over 18–26s. Colours = the product's accent, its secondary accent and one near-white spark (MailSonar: mint `#35e6cb`, violet `#d3b0ff`, `#eafffb`). The download CTA repeats them in other positions. |
| Rings | An SVG of circles and ellipses (1px, 20–30% of the muted colour, some dashed) at 50% opacity, partly off-screen top-right, rotating over 140–220s: globe meridians that double as sonar rings. |
| Texture | SVG-turbulence grain at 6% (`mix-blend-mode: overlay`) over everything; a vertical hairline shimmer bottom-right of the hero; a 44px hairline grid behind the screenshot marquee. |
| Text | Ink = product's text colour (`#dceaf4`), muted = product's muted colour (`#92a9bd`), dim = muted at 60%. |
| Accent | The product's accent (`--teal`, MailSonar mint `#26f5d2`) for icons, active states, the HELM-like node, live dots, focus ring. |
| Echo | The product's warning or "contact" colour (`--ember`, MailSonar yellow `#f5e642`) only for sonar echoes and failed checks. Danger colour only for real critical states. |
| Answer card | The product's light theme: paper `#e6eef3`, ink `#15293c`, muted `#51687b`, accent `#007e75`. It is the only light surface on the page. |
| Display type | **Newsreader** 500 (serif), 44–68px, `letter-spacing:-.02em`, line-height 1.02; section titles 36–48px, centred. |
| UI type | **Geist** 400–600 for body and feature headings (24px, the second sentence of a heading in muted). |
| Mono | **Geist Mono** 10.5–12.5px for kickers (uppercase, `.08em`), chips, code, readouts, captions. |
| Shapes | Pills (`border-radius:999px`) for every button and switch; cards 16px; inner stages 8px; chips 5px. No sharp corners, no shadows except under the two hero panels. |
| Buttons | Primary: ink-coloured fill with dark text, 34–40px tall. Secondary: 1px line outline. Arrow slides 3px on hover. |

**Default palette** when the product has none: `--bg #080d17`, `--bg-2 #0c1420`, `--card-solid #101a29`,
`--line rgba(41,61,80,.75)`, `--tx #dceaf4`, `--mu #92a9bd`, `--teal #26f5d2`, `--ember #f5e642`.
**Warm variant** (pure "API platform" look): `--bg #11100f`, `--bg-2 #171615`, `--card-solid #242322`,
`--tx #dbdee3`, `--mu rgba(219,222,227,.65)`, `--teal #4cc6cd`, `--ember #ff8a3d`, light streaks `#ffa35c`,
`#ffd2a1`, `#fff1df`, answer paper `#dcdad6`.

## 3. Section patterns

1. **Top bar** – sticky 64px, 72% ground with blur, hairline once scrolled. Mark + lowercase wordmark, 5–6 text
   links, sound toggle (round, speaker icon), EN/TR pill switch, solid "Download" pill, outline "GitHub" pill.
   Below 1040px: links fold into a menu button (`aria-expanded`).
2. **Hero** – columns .9fr / 1.1fr. Left: mono kicker (`NAME · vX · STATUS`), serif headline (3 short lines), muted
   lead with one bold phrase, two pills, mono meta row. Right: the **stage** (§4): request panel top-right, answer
   card overlapping bottom-left. Behind: light streaks, rings, shimmer, sonar pings with 3–4 labelled contacts.
3. **Product** – hairline, then a grid of a 184px **sticky sub-nav** (scroll-spy, active = ink) and content:
   an intro row (icon + **bold name**: muted sentence | check list of 5 facts), a large card with a **flow diagram**
   (input → central node with 2–3 satellites → mono tool trace that lights line by line → output pill), then
   **feature cards**: left = icon + title, muted sub-headline, dim note, pill link; right = dark stage with a small
   live demo of that feature (hop list + auth badges, kill-chain stepper, batch dot grid, provider roller).
4. **Depth sounding** – echo-waveform divider; left: kicker, serif title, lead, "Send ping" pill and an echo log
   (`000 m  Surface · finding`); right: a tall sounder with one band per layer (label + mono depth), a beam that
   travels down, and an echo dot with the finding at each layer. Divider again below.
5. **Screens** – centred kicker, serif title, lead; two marquee rows of screenshot cards (opposite directions,
   pause on hover) with a mono "Screen" chip and a caption; a mono note on what data is shown.
6. **Download** – the light streaks again; centred serif title over two lines, lead, one pill per platform (the
   visitor's likely OS first and solid), a mono note on signing/installation, underlined secondary links.
7. **FAQ** – serif title left, `<details>` accordion right with a plus that turns into a cross; 5–6 honest answers
   (privacy, AI optional, formats, limits, validation status, install warnings).
8. **Footer** – wordmark + one line, three link columns, mono signature with version, licence and the honest status.

## 4. Signature interactions

* **Cited answer** – the answer types itself (2 chars / 16ms) into the light card; citations are small numbered
  buttons whose tooltip shows the source record (`04-phishing.eml · From … · spf=fail`). Source chips and a mono
  footer (`4 citations · 6 evidence files`) sit below. Built with `textContent` and `createElement` only.
* **Request panel** – `role="tablist"` tabs (skill file, raw input, build commands) with arrow keys; lines appear
  every 110ms with line numbers from a CSS counter; a copy button.
* **Sonar pings** – every 4.8s while the hero is visible a ring (1px border, growing `width/height`, *not*
  `transform: scale`, which would thicken the border) leaves the rings' centre. Each contact lights when the ring's
  radius reaches it (≈ 55% of the duration for an ease-out curve), glows for 1.8s and fades. A click on empty hero
  space sends a smaller ring from the pointer.
* **Depth sounding** – on first view (and on "Send ping") the beam grows down in 4.6s; each layer's echo dot appears
  in turn with two ripple rings and a line is added to the echo log (`aria-live`).
* **Sound (optional)** – `assets/sound.js` synthesises everything with Web Audio: ping = sine ≈1250 Hz with a 2nd
  partial, 8ms attack, 1.7s exponential decay, slight pitch drop, into a 0.34s feedback delay through a 1.4 kHz
  low-pass ("underwater tail"); echo = quieter, darker, panned to the contact's x position; deeper layers echo
  lower and quieter. **Off by default**; the toggle creates the `AudioContext` on click; a stored "on" is only
  restored on the visitor's next click (autoplay rules). No audio files.
* **Feature stages** loop only while visible: hops light bottom-up then auth badges turn echo-coloured; kill-chain
  steps fill a line then a dashed verdict lights; dots fill in batches with a teal checkpoint dot; a provider list
  rolls with the centre item sharp and the rest blurred.
* **Reveal** – sections rise 16px and fade in; echo dividers draw their stroke.

## 5. Build rules

* Files: `index.html`, `assets/style.css`, `assets/app.js`, `assets/sound.js`, `assets/i18n.js`, `images/`.
  No framework, no CDN except Google Fonts (Geist, Geist Mono, Newsreader). Works from `file://` and GitHub Pages.
* All colours are custom properties on `:root`; change the palette there only.
* EN is the HTML; `i18n.js` holds TR for every `[data-i18n]` key plus the strings app.js writes (tabs, answer,
  layers, captions, sound labels). The language is stored in `localStorage` inside `try/catch`.
* Accessibility: skip link; one `h1`; stage is a labelled group; the diagram SVG has a `<title>`; the sounder is
  `role="img"` with a label and the echo log is `aria-live`; tabs with arrow keys; sound toggle `aria-pressed`
  with a changing label; focus ring 2px accent.
* Responsive: ≤1040px one column, sub-nav becomes a sticky horizontal scroller, menu button; ≤640px request
  panel and answer card stack, sounder hits move under their labels, OS pills full width. No horizontal scroll at
  360px.
* `prefers-reduced-motion`: no animation; contacts, echoes, steps and trace are shown complete; marquee becomes a
  scrollable row.

## 6. Writing the copy

* Headline: one plain promise in the product's own words ("Detect threats beneath the surface."). Kickers are
  labels (`SONAR · DEPTH SOUNDING`), not slogans.
* Feature heading = name + what it does in one muted sentence; the note lists real capabilities.
* State limits and status honestly (not validated, unsigned builds, AI output needs review).
* Every demo says "synthetic", "demo" or "illustration". No invented customers, numbers or quotes.

## 7. Finish checklist

- [ ] Palette taken from the product's UI tokens (file named in the commit or README).
- [ ] Every fact, ID, format and version traces to the product's sources; demo data is labelled.
- [ ] Citations point to real record types; tooltips work with keyboard focus.
- [ ] Ping rings stay 1px; contacts light when the ring reaches them; pings pause off-screen.
- [ ] Sound is off until clicked; no audio files; no console errors when toggled.
- [ ] EN/TR switch changes every visible string, including JS-written ones; `<html lang>` updates.
- [ ] Reduced motion shows complete states; no horizontal scroll at 360/390px.
- [ ] Screenshots at 1440×900 and 390×844 (`node scripts/screenshots.mjs example/index.html screenshots`).
