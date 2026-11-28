---
name: constellation-velvet-academy
description: Learning academies, course catalogues, training portals and awareness programmes styled as "constellation on black velvet" — pure black (with a paper-white light theme), very thin Inter (weight 200 body, 400 headlines with tight tracking), one amber label colour for kickers and the second headline line, uppercase violet pill buttons, and a canvas constellation of tiny outlined and filled triangles arranged on a slowly turning sphere that shies away from the pointer. Comes with a full gamified learning loop: XP, levels and ranks, a streak, a badge strip, a searchable catalogue with topic and level chips, category-tinted course covers with line icons and scattered triangles, a course sheet with chapters and a case study, a quiz with instant feedback, a certificate that unlocks at 100 %, toasts, EN/TR and light/dark. Use for e-learning, onboarding, compliance or security-awareness training, course marketplaces, workshop or bootcamp sites, when the user asks for a "dark academy", "constellation", "gamified training", "XP and badges" or "Dala-like" black look, or wants an existing learning site restyled this way. Produces one static page with a CSS file, a data file, a dependency-free script and an i18n file; Google Fonts (Inter) only; progress lives in localStorage.
---

# Constellation velvet academy

The page is a night sky on black velvet: almost everything is black and white, text is whisper-thin, and colour
appears only as tiny triangles, category dots, one amber label and the violet buttons. The hero's constellation
is the brand: hundreds of small triangles in six colours on a turning sphere. Below it, learning feels like a game
without looking like one: quiet numbers (XP, courses, badges), a slim progress line and outlined badge tiles.

The reference build is `example/index.html`: **Lumen AI Literacy Academy**, a fictional demo with ten short AI
literacy courses, quizzes, badges and a certificate in English and Turkish. The style comes from a real
cybersecurity awareness academy; the example deliberately uses different content so it works as a template.
Detailed code is in `references/components.md`; `screenshots/` shows every state at 1440×900 and 390×844.

If the user names a reference site, take its *style* only: never its name, logo, courses, copy or images.

## 1. Before designing

1. Collect the programme: course list with topic, level, duration, XP, a 1-line summary, 2–5 chapters, a case study
   and 3–5 quiz questions per course. Put it in `assets/data.js`; nothing is hard-coded in the HTML.
2. Pick **4–6 topics**, each with a dark-theme colour and a darker light-theme colour (see §2 palette).
3. Decide the rules: XP per course, quiz bonus, XP per level, rank names, badge conditions, certificate condition.
   Keep them simple and stated on the page (badge tooltips, certificate text).
4. Mark demo content as demo (kicker, footer, certificate note). Do not invent completion counts, learner numbers,
   accreditation or testimonials. Say where progress is stored ("in this browser only").

## 2. Visual DNA

| Element | Rule |
|---|---|
| Ground | Dark: pure `#000`, dialogs `#0a0a0a`, covers `#0c0c0c`. Light: pure `#fff`, covers `#f2f2f2`. Both themes are first-class; `[data-theme]` on `<html>`. |
| Text | White / `#0a0a0a`; secondary `#9a9a9a` / `#5f5f5f`. Body **Inter 200** at 18px; headlines Inter 400, `letter-spacing:-.035…-.045em`, line-height ≈1. |
| Label | Amber `#ffb829` (light `#8a5a00`) for kickers (12px, 600, uppercase, `.18em`), the third headline line, ranks, counts and the quiz step. Nothing else is amber. |
| Action | Violet `#8052ff` (light `#6d3bf5`): solid pill buttons (14px, 600, uppercase, `.05em`), avatar, progress fill, focus ring, selected chip tint. Secondary actions are underlined text buttons. |
| Topics | 6 colours on dark: `#8052ff`, `#3dbd9c`, `#ffb829`, `#f472b6`, `#7da2ff`, `#c084fc`; light: `#6d3bf5`, `#0f6b58`, `#8a5a00`, `#be185d`, `#2563eb`, `#7c3aed`. Used for 6px dots, cover tint (7 %) and the cover's line icon. |
| Levels | Beginner = success green, Intermediate = amber label, Advanced = danger red; uppercase 10px. |
| Shapes | Pills (`9999px`) for buttons, chips, language switch, profile chip; 24px radius for covers and sheets; 16px for options and boxes; 14px badge tiles. Hairlines at 14 % alpha. No shadows. |
| Particles | Tiny equilateral triangles (1–4px), outlined (1px) or filled at random, in the topic palette. They are the only decoration. |

## 3. Section patterns

1. **Header** – sticky, same colour as the ground, no border. Left: triangle mark + uppercase name + spaced
   sub-line. Right: EN/TR pill switch, round theme button (moon/sun), profile chip (avatar circle + name + level).
2. **Hero** – columns 1.08fr / .92fr, min 66vh. Left: amber kicker, three-line headline (third line amber), thin
   lead (max 46ch), violet pill + underlined text button, three stats (big thin number + spaced uppercase label).
   Right: the **constellation canvas** (460px) with a caption: pulsing violet dot + uppercase spaced text.
3. **Progress** – two columns. Left: 64px avatar, amber "Your progress" kicker, name (36px), `Level N · Rank` in
   amber, streak on the right; XP line (`252 XP / 500 XP`) and a 2px progress bar; three counters. Right: "Badges"
   panel head with `2 / 8` in amber and a grid of 42px outlined badge tiles (earned = filled surface + amber icon,
   locked = 35 % opacity); tooltip on hover/focus.
4. **Catalogue** – amber kicker, two-line headline, live result count right-aligned. Filter bar: underlined search
   field with a `/` key hint, two underlined selects (duration, sort); chip rows labelled `TOPIC` and `LEVEL`
   (dot + name + count; selected = violet tint, count turns amber); "clear all filters" link when filtering.
5. **Course grid** – 3 / 2 / 1 columns, gap 46px × 30px. Card = 156px rounded cover (topic tint, centred 74px line
   icon in topic colour, 16 seeded triangles, `+XP` top-right, ✓ dot top-left when done) + topic dot label and level
   on one line + 23px title + 2-line summary + clock/duration and a `✓ COMPLETE` toggle. Whole card opens the sheet.
6. **Certificate CTA** – hairline row: title + condition text, violet pill disabled until the condition is met.
7. **Footer** – uppercase name, the disclaimer, the storage note, all in 12px grey.
8. **Dialogs** – sheets on a blurred overlay: cover strip, close ×, dot label + level, 32px title, summary,
   chapters separated by hairlines, a case-study box with an amber label, a sticky footer with meta, "Start quiz"
   (underlined) and "Mark as complete" (violet). Quiz sheet: 2px progress, amber `QUESTION 1 OF 3`, question, lettered
   options (A/B/C circles) that turn green/red, one-line explanation, Next. Result: huge thin percentage + amber
   score line. Profile sheet: one underlined field + Save. Certificate: centred, constellation behind, name in amber.
9. **Toast** – pill at the bottom centre with an amber ✦, for completions, badges and saves.

## 4. Signature interactions

* **Constellation** – 520 triangles (×0.7 on phones) on a Fibonacci sphere with ±10 % radius jitter, rotating
  around Y (0.12 rad/s) with a fixed −0.35 rad tilt and a simple perspective; size and alpha grow with depth; each
  triangle spins slowly. Within 90px of the pointer triangles are pushed away and ease back (`*0.92` per frame).
  36 faint ambient triangles twinkle around it. Rebuilt only when the theme (palette) or size changes; paused when
  off-screen; static with reduced motion.
* **Seeded covers** – each cover's triangles come from a PRNG seeded by the course id, so a card always looks the
  same; most triangles use the topic colour, every third uses the full palette.
* **Learning loop** – completing a course adds its XP; the first quiz attempt adds up to 40 % bonus XP by score;
  level = `floor(xp / 250) + 1`; badges are recomputed from state and every newly earned one is announced in a
  toast; the certificate unlocks when every course is done and every quiz is at 100 %.
* **Quiz** – options are shuffled each time (data keeps the correct answer at index `c`); answering disables the
  options, marks the right one green and a wrong pick red, shows the reason and focuses Next.
* **Instant filters** – search (title, summary, chapters, topic), topic, level, duration and sort update the grid
  and the `aria-live` count on every keystroke; `/` focuses the search.
* **Theme and language** – both switch instantly, are stored, re-render every string (including toasts, badge
  tooltips and quiz text) and recolour the constellation and covers.

## 5. Build rules

* Files: `index.html`, `assets/style.css`, `assets/data.js` (programme), `assets/i18n.js` (UI strings),
  `assets/app.js`. No framework, no CDN except Google Fonts (Inter 200–700). Works from `file://` and Pages.
* State is one immutable object (`{ name, lang, theme, done, quiz, xp, themes, days }`) replaced with spread on
  every change and saved to `localStorage` inside `try/catch`; the page works without storage.
* Data text is inserted with `textContent` / `createElement` only; `innerHTML` is used only for static strings
  from `i18n.js` and the built-in SVG icons. The profile name is trimmed, stripped of control characters and
  limited to 24 characters.
* Dialogs are native `<dialog>` with `showModal()`, a labelled title, an `aria-label`led close button and a backdrop
  click to close. Chips and toggles use `aria-pressed`; the result count and quiz feedback are `aria-live`.
* Tooltips that are hidden must use `display:none` (not only `opacity:0`), or they widen the page on phones; the
  body also has `overflow-x: clip`.
* Responsive: ≤1080px hero and progress stack (constellation first), 2-column grid; ≤640px one column, header
  hides sub-line and profile text, sheet paddings 22px. No horizontal scroll at 360px.
* `prefers-reduced-motion`: no animation or transition; the constellation is drawn once.

## 6. Writing the copy

* Headline: three short lines, the last one in amber, stating the promise of the programme.
* Course titles are plain skills ("Writing a Clear Request"), summaries one concrete sentence, chapters teach one
  idea each, the case study is a short realistic story with the lesson in the last sentence.
* Quiz answers: one correct, two plausible wrong ones, plus a one-line reason shown after answering.
* Badge names are short and friendly; their hints state the exact condition.

## 7. Finish checklist

- [ ] Content lives in `data.js`; topics have dark and light colours; demo content is labelled.
- [ ] XP, levels, badge and certificate rules work and are visible to the learner.
- [ ] EN/TR and light/dark switch every string and colour, including JS-written ones; `<html lang>` updates.
- [ ] Constellation pauses off-screen, avoids the pointer, rebuilds on theme change, is static with reduced motion.
- [ ] Dialogs close with ×, Esc and backdrop click; keyboard focus is visible everywhere.
- [ ] No horizontal scroll at 360/390px (check hidden tooltips); no console errors.
- [ ] Screenshots at 1440×900 and 390×844 (`node scripts/screenshots.mjs example/index.html screenshots`).
