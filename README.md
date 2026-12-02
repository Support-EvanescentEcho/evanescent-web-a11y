# Evanescent Echo — Shared Accessibility Layer

Accessibility layer used by the official **Evanescent Echo** websites (`https://support-evanescentecho.github.io/`). Aim: WCAG 2.2 level AA. This is the aim, not a certification.

## Architectural Role

Every website in the Evanescent Echo ecosystem loads this layer from one place, so all of them share the same behaviour and the same visitor preferences:

- **Portal Home:** `https://support-evanescentecho.github.io/`
- **Project websites:** Hours Lived, Echoes of Them and the rest of the suite as each one is published, under `https://support-evanescentecho.github.io/<project>-web/`

What it provides on those sites:

- A base for every visitor: skip link, a two-tone focus ring visible on any background, and respect for the system's reduced-motion and forced-colours settings.
- The visitor's light or dark theme on the page before it is drawn (saved by each site under `theme`), so moving between pages never flashes the other theme. Same-site navigation fades between pages, except when motion is reduced.
- An "Accessibility" panel in 10 languages: text size, a readable typeface, text spacing, underlined links, high contrast, reduced motion and a stronger focus outline. Choices stay in the visitor's browser and apply across all the suite's websites; nothing is sent anywhere.

## Tech Stack

- **Code:** Vanilla CSS3 and Vanilla JavaScript (`a11y.css`, `a11y.js`). Zero dependencies, no build step.
- **Hosting:** GitHub Pages, served at `https://support-evanescentecho.github.io/evanescent-web-a11y/`.

## Tests

`tests/` checks every suite website before a push: axe-core (WCAG 2.0, 2.1 and 2.2, levels A and AA) in light, dark and high contrast, reflow at 320 and 375 px with text at 200 % and wider spacing, and the panel itself (skip link first, Esc, focus return, preferences shared across sites).

```
cd tests
npm install
npm test
```

It expects the websites as sibling folders (`support-evanescentecho.github.io`, `hours-lived-web`, ...) and serves them the way GitHub Pages does. It uses the installed Chrome or Edge; without one, run `npx playwright-core install chromium` first. Pending work and history: [docs/TRACKER.md](docs/TRACKER.md).

## Copyright & License

**Copyright © 2026 Evanescent Echo. All rights reserved.**

- The files in this repository are public only so that GitHub Pages can serve them to the Evanescent Echo websites.
- No license is granted to copy, modify, redistribute or reuse this code, in whole or in part, outside the Evanescent Echo websites.
