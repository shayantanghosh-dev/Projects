<h1 align="center">Frontend Lab · Web Development Projects</h1>

<p align="center"><b>Interactive frontend projects · Responsive design · Browser APIs</b><br/>Twelve independently runnable practice projects in HTML, CSS and JavaScript, organized in one live gallery.</p>

<p align="center">
<a href="https://frontend-lab-shayantan.vercel.app/"><img src="https://img.shields.io/badge/Live_Gallery-4F46E5?style=flat-square&logo=vercel&logoColor=white" alt="Live gallery"/></a>
<a href="https://github.com/shayantanghosh-dev/Projects/actions/workflows/ci.yml"><img src="https://github.com/shayantanghosh-dev/Projects/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"/></a>
<a href="https://developer.mozilla.org/en-US/docs/Web/HTML"><img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5"/></a>
<a href="https://developer.mozilla.org/en-US/docs/Web/CSS"><img src="https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS"/></a>
<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript"/></a>
<a href="https://playwright.dev/python/"><img src="https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white" alt="Playwright"/></a>
</p>

<p align="center"><a href="#project-index">Project index</a> · <a href="#interaction-design">Interaction design</a> · <a href="#run-locally">Local setup</a> · <a href="#verification">Verification</a></p>

[![Frontend Lab live gallery with twelve projects](docs/screenshots/gallery.jpg)](https://frontend-lab-shayantan.vercel.app/)

<sub>Actual Chromium screenshot from static exercise verification, 31 December 2026.</sub>

## Overview

[Explore the live gallery](https://frontend-lab-shayantan.vercel.app/), search by project or skill, filter by interaction/layout/game, and navigate straight to any exercise. The collection demonstrates progression from basic responsive layouts to client-side validation, stateful interactions and accessible browser controls. All projects run in a browser; no server accounts, payments, or credential submission are implemented.

## Project index

| Project | Live demo | Source | Learning focus |
|---|---|---|---|
| Login UI | [Open](https://frontend-lab-shayantan.vercel.app/Login%20Page/) | [Files](Login%20Page/) | Form validation, responsive modes and password visibility |
| Kitchen Notes | [Open](https://frontend-lab-shayantan.vercel.app/cooking-recipe/) | [Files](cooking-recipe/) | Multipage navigation, recipes, detail routes, filters |
| Dice game | [Open](https://frontend-lab-shayantan.vercel.app/dice-game/) | [Files](dice-game/) | Randomization, accessible results and score reset |
| Percussion pad | [Open](https://frontend-lab-shayantan.vercel.app/drum-kit/) | [Files](drum-kit/) | Keyboard and click event handling |
| Accessible modal | [Open](https://frontend-lab-shayantan.vercel.app/modal/) | [Files](modal/) | Native dialog, Escape and focus restoration |
| Personal bio card | [Open](https://frontend-lab-shayantan.vercel.app/personal-bio-card/) | [Files](personal-bio-card/) | Profile layout and typography |
| Reflection generator | [Open](https://frontend-lab-shayantan.vercel.app/quote-generator/) | [Files](quote-generator/) | Dynamic text and non-repeating selection |
| Showcase card | [Open](https://frontend-lab-shayantan.vercel.app/showcase-card/) | [Files](showcase-card/) | Content hierarchy and responsive cards |
| Sequence memory | [Open](https://frontend-lab-shayantan.vercel.app/simons-game/) | [Files](simons-game/) | State transitions, keyboard/touch and visual recall |
| StreamShelf catalog | [Open](https://frontend-lab-shayantan.vercel.app/streaming-ui/) | [Files](streaming-ui/) | Original fictional media landing design |
| StreamShelf library | [Open](https://frontend-lab-shayantan.vercel.app/streaming-ui-2/) | [Files](streaming-ui-2/) | Search, filter and browser-local saves |
| TinDog concept | [Open](https://frontend-lab-shayantan.vercel.app/tindog/) | [Files](tindog/) | Product landing concept and pricing preview |

## Interaction design

- Shared gallery with live search, category filters and individual source links.
- Each exercise owns its markup, styles and behavior. No external authentication or credential storage.
- Responsive layouts, labeled controls, keyboard navigation and accessibly announced feedback.
- The two historical streaming layout exercises now use an original fictional catalog instead of proprietary brand interfaces. Their older media is excluded by the deployment build.
- The contact, login and plan-selection exercises are explicitly client-only simulations, not real submissions.

## Run locally

```bash
git clone https://github.com/shayantanghosh-dev/Projects.git
cd Projects
node scripts/build-gallery.mjs
python -m http.server 8080 --directory dist
```

Open `http://localhost:8080`. The build copies only the intended exercise assets into the deployable gallery.

## Verification

```bash
node scripts/check-static.mjs
node scripts/build-gallery.mjs
```

The [CI workflow](https://github.com/shayantanghosh-dev/Projects/actions/workflows/ci.yml) verifies local paths and JavaScript syntax, builds the deployment, and runs Chromium checks across all twelve exercises and recipe subpages at 1440, 768, 390 and 320 px. Browser screenshots are retained as workflow artifacts; the tests exercise real form validation, dice, percussion, dialog focus, reflections, memory rounds, recipe filters, library saves and plan previews.

No backend or authentication service is required; server security, database transactions and production migrations are not applicable to this static collection.

---

<p align="center"><sub>Built by <a href="https://github.com/shayantanghosh-dev">Shayantan Ghosh</a></sub></p>
