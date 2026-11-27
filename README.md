# Evanescent Echo — Shared Accessibility Layer

Accessibility layer used by the official **Evanescent Echo** websites (`https://support-evanescentecho.github.io/`). Aim: WCAG 2.2 level AA. This is the aim, not a certification.

## Architectural Role

Every website in the Evanescent Echo ecosystem loads this layer from one place, so all of them share the same behaviour and the same visitor preferences:

- **Portal Home:** `https://support-evanescentecho.github.io/`
- **Project websites:** Hours Lived, Echoes of Them, Keepsake, Komorebi and the rest of the suite, each under `https://support-evanescentecho.github.io/<project>-web/`

What it provides on those sites:

- A base for every visitor: skip link, a two-tone focus ring visible on any background, and respect for the system's reduced-motion and forced-colours settings.
- An "Accessibility" panel in 10 languages: text size, a readable typeface, text spacing, underlined links, high contrast, reduced motion and a stronger focus outline. Choices stay in the visitor's browser and apply across all the suite's websites; nothing is sent anywhere.

## Tech Stack

- **Code:** Vanilla CSS3 and Vanilla JavaScript (`a11y.css`, `a11y.js`). Zero dependencies, no build step.
- **Hosting:** GitHub Pages, served at `https://support-evanescentecho.github.io/evanescent-web-a11y/`.

## Copyright & License

**Copyright © 2026 Evanescent Echo. All rights reserved.**

- The files in this repository are public only so that GitHub Pages can serve them to the Evanescent Echo websites.
- No license is granted to copy, modify, redistribute or reuse this code, in whole or in part, outside the Evanescent Echo websites.
