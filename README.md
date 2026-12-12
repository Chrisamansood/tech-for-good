# Tech for Good

Static directory for Chrisaman Sood's public AI agents, open tools and writing.

## Local preview

```bash
npm test
npm run build
npm run serve
```

Open `http://localhost:4173/` after starting the server.

The page is generated from `src/content.js` by `scripts/build.mjs`. The generated `index.html` remains readable with JavaScript disabled; `src/app.js` adds category filtering and accessible live status updates.

Card types, color roles and preview covers are defined in `src/presentation.js`, shared by the build and browser renderers. Real project captures are stored in `assets/previews/`; that directory's README records their sources. The directory appears before the longer biography and credentials. Cards use three columns on desktop, two on tablet and one on mobile.

The portfolio homepage adds Chris's portrait, six featured projects, three YouTube videos, and three articles. Homepage selections and video metadata live in `src/portfolio.js`; project and article selections reference the same records in `src/content.js` as the full directory. The expandable collection keeps all resources and category filters available. Project, video and article cards retain wide 16:9 banners.

## Content boundaries

- Pending or unverified destinations remain non-clickable.
- Metrics remain editorial reach labels and are not presented as product-user counts.
- ATLAS is described as a bounded reference implementation.
- Indian AI Lawyer retains its general-information, not-legal-advice boundary.

The production site is https://chrisamansood.com/. GitHub Pages serves the repository root on `main`; run `npm test` before publishing changes.
