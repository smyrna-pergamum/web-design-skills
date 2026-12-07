# Chalkboard kitchen components

The complete implementation is in [example/index.html](../example/index.html). It is buildless and all assets are local.

## Palette and type

```css
:root{
 --color-paper:oklch(28% .009 65);--color-paper-2:oklch(24% .009 65);--color-paper-3:oklch(34% .009 65);
 --color-ink:oklch(95% .014 85);--color-muted:oklch(78% .015 85);--color-rule:oklch(58% .012 85);--color-accent:oklch(52% .19 29);--color-accent-ink:oklch(98% .009 85);--color-focus:oklch(84% .16 90);
 --color-papery:oklch(95% .019 85);--color-dark:oklch(25% .012 65);--color-green:oklch(49% .1 136);--color-leaf:oklch(68% .13 129);--color-tomato:oklch(60% .2 29);--color-yellow:oklch(85% .14 90);--color-shadow:oklch(12% .01 65 / .4);--color-clear:transparent;
 --font-display:'Caveat',cursive;--font-body:'Hanken Grotesk',sans-serif;--font-outlier:'Cabin Sketch',cursive;
 --space-3xs:2px;--space-2xs:4px;--space-xs:8px;--space-sm:12px;--space-md:16px;--space-lg:24px;--space-xl:40px;--space-2xl:64px;--space-3xl:96px;--space-4xl:144px;
 --container:1320px;--gutter:clamp(20px,4.7vw,64px);--gap-columns:32px;--text-display:clamp(110px,22vw,310px);--text-section:clamp(48px,6vw,80px);--text-title:32px;--text-md:16px;--text-sm:14px;--dur-short:220ms;--ease-out:cubic-bezier(.2,.7,.2,1);--radius-card:4px;
}
```

## Interactive food

Use a native button around the preview and details affordance, with a transformed child wrapper. The parent stays fixed for pointer measurement and keyboard focus. Pointer events update only four CSS custom properties: --mx, --my, --rx and --ry. Reset all four on pointerleave and blur. The native dialog provides focus trapping and Escape handling.

## Language model

The inline translations object contains tr, en and de, with identical keys. Static content uses data-i18n; dishes use localized name, description, ingredients and allergens. applyLanguage updates document.lang, title, labels, image alternatives and locale-formatted prices. It preserves current filter, sound and table state.

## Music

```html
<audio id="restaurant-music" src="assets/food-music.mp3" loop preload="none"></audio>
```

Start playback from a deliberate click. Set the toggle only when the play promise succeeds and guard stale promises with an incrementing request token. Pause without resetting currentTime. The supplied Food Food Music recording by GR0ZA was re-encoded to 112kbps MP3 for the web; it remains the full track.

## Table note

Use native party, date and time inputs. The date minimum is the visitor’s local calendar day. A valid submission updates an aria-live paper note with the selections and an explicit statement that no actual reservation exists. No personal data is requested or sent.

## Images and licences

User-supplied Pixabay photographs are credited by source link in the footer. The lead sandwich is a transparent background-extracted derivative of Pixabay image 2977251. All other photographs remain unchanged. The botanical SVGs are original linework.

## Responsive captures

Screenshots 01-home through 05-masa have 1440×900 desktop and 390×844 mobile variants.
