# Tech for Good Website Design

## Decision

Build a standalone, static directory for Chrisaman Sood's public AI agents, open tools, writing and reflection projects. The approved visual direction is dark mode with a near-black page, white and muted-gray typography, flat charcoal agent cards, thin borders and no decorative gradients, glows, pills, shadows, ornamental icons or numbered section markers.

## Page structure

1. Header: Chrisaman Sood and a LinkedIn connection link.
2. Hero: `Tech for Good`, the short display line `Free AI agents`, the continuation `for people, communities and causes.`, the approved description and two actions.
3. Credibility strip: the approved patent, experience and AI-for-all claims.
4. Directory: purpose statement, horizontally scrollable category filters and a responsive card grid.
5. Footer: descriptor, Medium, GitHub, LinkedIn and a LinkedIn contact link.

## Content and behavior

- Keep content in one JavaScript data module.
- Render one shared card component for agents, projects and articles.
- Preserve the approved category order: All, Civic Help, Learning & Accessibility, Animals, Responsible AI, Open Tools, Writing, Reflection.
- `All` renders every approved public item; each category renders only its matching items in display order.
- Supplied external links open in a new tab with `rel="noopener noreferrer"`.
- Missing or unverified destinations render a non-clickable `Coming soon` or `Link pending` state.
- Keep metrics exactly as editorial labels and never present reach as product users.
- ATLAS remains a bounded reference implementation; Indian AI Lawyer keeps its legal-information boundary.
- The page remains readable with JavaScript disabled; filtering is the only progressive enhancement.

## Accessibility and responsive behavior

- Use semantic landmarks, headings, navigation and articles.
- Every filter is a keyboard-operable button with a visible focus state.
- Every active external destination has descriptive link text.
- Desktop uses three cards per row, tablet two and mobile one.
- Category controls scroll horizontally on small screens without causing page overflow.
- Use high-contrast dark-mode text and borders; do not rely on color alone for status.

## Boundaries

- Create only `tech-for-good-site/`; do not modify `concepts-site` or other existing projects.
- Use semantic HTML, modern CSS and light vanilla JavaScript only.
- Do not add a backend, database, CMS, analytics, cookies, forms or an AI assistant.
- Do not publish, repoint the domain, modify DNS or replace WordPress.
- Keep all unverified recognition claims and missing destinations out of active-link states.
