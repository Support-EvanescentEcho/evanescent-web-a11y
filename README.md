# evanescent-web-a11y

Accessibility layer shared by every Evanescent Echo website. Aim: WCAG 2.2 level AA. This is the aim, not a certification.

It has two parts:

1. **A base that applies to every visitor.** It adds a skip link to `<main>`, a two-tone focus ring that stays visible on any background, and wrapping for long words. It also follows the visitor's system settings for reduced motion and Windows forced colours.
2. **A preferences panel**, opened from an "Accessibility" button and shown in 10 languages. It offers:
   - text size from 100 % to 200 %
   - a readable typeface (Atkinson Hyperlegible)
   - WCAG 1.4.12 text spacing
   - always-underlined links
   - high contrast
   - reduced motion
   - a stronger focus outline

   Choices are saved in `localStorage` under `ee-a11y-v1`. All the sites are served from `support-evanescentecho.github.io`, so a choice made on one site applies to all of them. Nothing is sent anywhere. The only network request is Atkinson Hyperlegible, which comes from Google Fonts and only after the visitor turns that option on.

No dependencies and no build step. The whole layer is two files.

## Use

In `<head>`, after the site's own stylesheet:

```html
<link rel="stylesheet" href="/evanescent-web-a11y/a11y.css">
<script src="/evanescent-web-a11y/a11y.js"></script>
```

The script runs synchronously so saved preferences are already on `<html>` before the first paint.

Add `data-a11y-slot` to the element that should hold the panel button, usually the header controls. Without one, the button floats in the bottom-right corner.

## Contract with each site

- Font sizes in `rem`, so the text-size preference can scale them.
- `<html lang>` kept up to date when the visitor switches language. The panel follows it.
- `<html data-theme="light|dark">` holding the resolved theme.
- High contrast overrides these colour tokens: `--background`/`--bg`, `--surface`, `--surface-variant`, `--text-primary`/`--text`, `--text-secondary`/`--text-muted`, `--primary`, `--secondary`, `--tertiary`, `--accent`, `--border`, `--glow`, `--paper-grid`, `--card-shadow`. A site that uses other names must map them.
- The page itself must meet AA without the panel: contrast, labels, landmarks, headings and keyboard use. The panel adds options on top; it does not make a page compliant by itself.

## Checking a site

Serve `C:\Proyectos` locally so paths match production:

```
python -m http.server 8766 --bind 127.0.0.1 --directory C:/Proyectos
```

Then run axe-core 4.10 in light and dark mode, with the panel's options on and off. Also check the page at 320 px wide and at 375 px with 200 % text and wide spacing, where nothing may overflow sideways. These automated checks do not replace testing by hand with a screen reader.
