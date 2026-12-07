# Directory preview assets

Captured from Chris's public project pages on 6 December 2026:

- `community-animal-records.jpg`: https://chrisamansood.github.io/concepts/vaccsafe-community-animal-network/ — public concept dashboard; its figures belong to the prototype.
- `saarthi.jpg`: https://chrisamansood.github.io/concepts/saarthi-live-mission/ — initial mission screen of the illustrative demonstration.
- `time-travel.jpg`: https://chrisamansood.github.io/concepts/time-travel/ — introduction to the prototype.

These are local screenshots, not embedded remote pages. They do not establish deployed capability or actual usage. The corresponding cards retain their existing status and destinations.

Other resources use typographic covers or explicitly labeled example questions from `src/presentation.js`. GPT introductions required sign-in at capture time. The ATLAS public landing page now describes a different interface from the existing trust-boundary card, so that card uses a conceptual cover rather than a mismatched screenshot.

To replace a preview, add a locally stored screenshot and update its `image` and descriptive `alt` fields in `src/presentation.js`. Keep the fallback cover and run `npm test` and `npm run build`.
