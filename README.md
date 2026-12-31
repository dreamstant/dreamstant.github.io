# DreamStant Website — Version 1.0

A static, multi-page website for GitHub Pages.

## Pages
- `index.html` — Home
- `studio.html` — Studio
- `creations.html` — Creations
- `projects.html` — Projects
- `contact.html` — Contact

Each page is an independent HTML page. The layout is intentionally viewport-based with scrolling disabled.

## Before publishing: add the existing logo
The site keeps the existing DreamStant logo filename expected by the design:

`assets/dreamstant-logo-transparent.png`

The supplied DreamStant symbol has been converted to a transparent white mark for the dark header and is included at `assets/dreamstant-logo-transparent.png`.

## Publish on GitHub Pages
1. Extract the ZIP.
2. Copy `dreamstant-logo-transparent.png` into `assets/` (if you have it).
3. Upload the contents of this folder to the root of your GitHub Pages repository.
4. In repository Settings → Pages, select the branch and `/ (root)` if not already configured.
5. Open the published site URL.

No build step, framework, package installation, or API key is required.

## Language
- Browser language is detected on first visit.
- Chinese, Japanese, and English are supported.
- A manual language choice is saved in browser local storage and takes priority on later visits.

## Project links
The project entries currently use placeholder `href="#"` because public destination URLs were not provided. Replace these with the real URLs when ready.

## Notes
- Contact: `dreamstant@tutamail.com`
- No social links or member biographies are fabricated.
- External Google Fonts are used when available; system font fallbacks are included.
- `overflow: hidden` is intentional to keep every page within one viewport. On unusually small screens, content may need further layout tuning.
