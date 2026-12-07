---
name: chalkboard-kitchen
description: Playful one-page restaurant and food websites inspired by a hand-lettered chalkboard: warm charcoal, chalk-white sketch lettering, torn paper navigation, tomato-red actions, oversized isolated food photography, pointer-reactive dish previews, a filterable menu, ingredient dialogs, pantry accordions, kitchen story and a paper table-planning note. Use for creative restaurant, deli, shared-table, food and seasonal kitchen sites, especially when users want a chalkboard collage or mouse-reactive food. Fictional Atlasio restaurant example in English, German and Turkish with opt-in looping music.
---

# Chalkboard kitchen

A whole restaurant page built as a generous shared table on a chalkboard. The reference is `example/index.html`; all photography and audio are local in `example/assets/`. The fictional Atlasio brand is sample content. Keep a client's actual menu, pricing, opening hours and allergy information when supplied.

## 1. Before designing

- Identify the restaurant's cuisine, actual menu and licensed food images. Do not invent customer reviews, real locations, opening hours or provenance claims.
- Ask for actual booking details before wiring reservations. A concept may offer a table planner, clearly marked as a demonstration that makes no real reservation.
- Use client-provided food images first. Background extraction can isolate a lead dish; keep the original and the extracted version, document the edit and retain its source credit.

## 2. Visual DNA

| Element | Rule |
|---|---|
| Ground | Warm charcoal, with subtle static chalkboard grain. A quieter dark field behind the kitchen. |
| Ink | Chalk-white on dark; warm dark ink on paper. Keep body contrast clear. |
| Signal | Tomato red for the single primary action. Golden yellow for focus and enabled sound on dark. |
| Display | Caveat, 700. Large conversational headings with line breaks at natural phrases. |
| Wordmark | Cabin Sketch, 700, extremely large in the hero. This is the one outlier role. |
| Body | Hanken Grotesk, 400 and 700. Functional copy remains readable and untracked. |
| Material | Torn paper navigation, a paper pantry section, a tilted table note and botanical chalk linework. |
| Hero | Giant wordmark, one short invitation, one menu action and a dramatic isolated food photograph. |

## 3. Section patterns

1. **Hero:** oversized chalk wordmark and exploded sandwich cutout; pointer tilt, menu action, music and motion controls.
2. **Menu:** six food previews with category filters, sample prices, a short description and ingredient details on activation.
3. **Pantry:** a pale paper band with native details accordions showing ingredient photographs and concise notes.
4. **Kitchen:** a generous cooking photograph beside large handwritten copy.
5. **Table:** party, local date and time controls update a paper note. It is an honest concept planner, not a reservation service.
6. **Footer:** handwritten invitation, fictional-brand disclosure and expandable asset credits.

## 4. Signature interactions

- Food previews react to pointer position through a requestAnimationFrame-throttled transform on a wrapper. Clamp travel to about 14px and rotation to about 10 degrees. Reset on leave and blur. Do not animate on touch.
- Clicking a food preview opens a native dialog with its ingredients and example allergy notes. Escape closes it and focus returns to its trigger.
- Filters keep their aria-pressed state and hide only nonmatching dishes. Every dish remains visible without JavaScript.
- English, German and Turkish update the document language, accessible labels, menu, dialogs, prices and table note together. Remember the language locally.
- The user enables music explicitly. Use one local audio element with loop and preload=none; pause/resume honestly and handle rejected playback.
- Disable pointer transforms for prefers-reduced-motion and provide a visible motion toggle.

## 5. Build rules

- The example is a buildless HTML file with inline CSS and JavaScript. Photos and music are relative local assets. No framework, tracking or backend is needed.
- Keep all colours and fonts in root tokens. The optional tokens.css file mirrors the palette for reuse.
- Cap the main container at 1320px. Use minmax(0, ...) in image grids and overflow-x:clip on html and body.
- Load only three fonts: display, body and wordmark. Keep body text at least 16px; secondary labels may be 14px.
- Menu product previews are intentionally large interactive surfaces. Do not reduce them to tiny image buttons.
- Use native labels, details, dialog and date inputs. Keep instant focus outlines on both dark and paper surfaces.
- Include no fake submission success. Connect an actual reservation service before changing the planner into a booking form.

## 6. Copy and language

- The voice is conversational and food-specific: one ingredient, one bite, one shared table.
- Avoid fake scarcity, invented awards or health claims.
- The reference's prices, ingredients and allergy notes are illustrative. Replace them with verified restaurant information for production.
- Translate functional labels and accessibility names, not only headings. Test longer German text at tablet and phone sizes.

## 7. Finish checklist

- [ ] All menu filters show the right dishes.
- [ ] Dish dialogs open with the correct image, ingredient and allergy information, and close with Escape.
- [ ] Pointer reactions reset, touch remains usable, reduced motion is static.
- [ ] English, German and Turkish update all copy and keep the chosen language.
- [ ] Music starts only after activation, loops, pauses and resumes.
- [ ] No horizontal scrolling at 320, 390, 768, 1024, 1280, 1440 and 1920px.
- [ ] The concept table note never claims a real reservation.
- [ ] Food and music credits remain accessible in the footer.
- [ ] Desktop and mobile screenshots capture each section.

Install: `/plugin install chalkboard-kitchen --marketplace smyrna-pergamum/web-design-skills`
