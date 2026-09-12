# Tech for Good Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a responsive, static dark-mode directory for Chrisaman Sood's approved Tech for Good projects, agents and writing.

**Architecture:** A data-first vanilla JavaScript page renders a semantic directory from one content module. CSS owns the dark visual system and responsive layout; a small controller owns category filtering and preserves the full list when JavaScript is unavailable.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript modules, Node's built-in test runner, Python standard-library HTTP server for local preview.

## Global Constraints

- Create only `tech-for-good-site/`; do not modify `concepts-site` or unrelated projects.
- Use no runtime dependencies, backend, database, CMS, analytics, cookies, forms or site-level AI assistant.
- Use the approved copy and exact editorial metric labels from the handoff and source sheet.
- Missing or unverified destinations must be non-clickable.
- External links must use a new tab with `rel="noopener noreferrer"`.
- Keep the site dark, black/white/gray-first, flat and free of gradients, glows, pills, oversized shadows and ornamental number markers.

---

### Task 1: Establish the data contract

**Files:**
- Create: `src/content.js`
- Test: `tests/content.test.mjs`

**Interfaces:**
- Produces `categories`, `projects`, `getProjectsByCategory(category)` and `getAllProjects()`.
- Each project has `id`, `order`, `category`, `type`, `title`, `subtitle`, `description`, `status`, `platform`, `metric`, `ctaLabel`, and optional `url` and `publishedDate`.

- [ ] **Step 1: Write the failing test**

  Assert that the category order has eight entries, project ids are unique, display orders are stable within each category, supplied URLs are absolute HTTP(S) URLs, and pending items have no active URL.

- [ ] **Step 2: Run the test to verify it fails**

  Run: `node --test tests/content.test.mjs`
  Expected: FAIL because `src/content.js` does not exist.

- [ ] **Step 3: Write the minimal content module**

  Export the approved category order and all approved cards from the handoff. Include only confirmed URLs: Indian AI Lawyer, Civic Escalation, Accountability Suite, Dyslexia Practice Planner, Community Animal Records, ATLAS, Time Travel and the approved Medium articles. Leave pending destinations undefined.

- [ ] **Step 4: Run the test to verify it passes**

  Run: `node --test tests/content.test.mjs`
  Expected: PASS.

- [ ] **Step 5: Commit the isolated project setup**

  Run: `git add src/content.js tests/content.test.mjs docs/superpowers/specs/2026-09-12-tech-for-good-website-design.md docs/superpowers/plans/2026-09-12-tech-for-good-website.md && git commit -m "feat: define tech for good content contract"`

### Task 2: Build the semantic page shell and dark visual system

**Files:**
- Create: `index.html`
- Create: `src/template.html`
- Create: `scripts/build.mjs`
- Create: `styles.css`

**Interfaces:**
- `scripts/build.mjs` generates `index.html` from `src/template.html` and `src/content.js`, so JavaScript-disabled output still contains the full directory without duplicating content as a hand-maintained source.
- `index.html` provides landmarks and generated mount points: `#project-list`, `#category-filters`, and `#filter-status`.
- `styles.css` provides the dark tokens, focus states, desktop/tablet/mobile layout and card surfaces.

- [ ] **Step 1: Write the failing structural test**

  Extend `tests/page.test.mjs` to read `index.html` and assert it has a `main`, header, nav, hero heading, credibility region, filter nav, project list, footer and a no-script readable fallback list.

- [ ] **Step 2: Run the test to verify it fails**

  Run: `node --test tests/page.test.mjs`
  Expected: FAIL because `index.html` does not exist.

- [ ] **Step 3: Write the semantic HTML and CSS**

  Add page metadata, skip link, header, approved hero copy, credibility strip, filter container and a server-readable list of the project cards. Add a `noscript` message explaining that the full directory remains available and filtering needs JavaScript.

- [ ] **Step 4: Run the structural test to verify it passes**

  Run: `node --test tests/page.test.mjs`
  Expected: PASS.

### Task 3: Implement rendering and filtering

**Files:**
- Create: `src/app.js`
- Modify: `index.html`
- Modify: `tests/page.test.mjs`

**Interfaces:**
- `renderProjects(projects, mount)` replaces the project list contents with cards.
- `createProjectCard(project)` returns an `HTMLElement` with safe text nodes and a non-clickable pending state when `project.url` is absent.
- `filterProjects(category)` updates the list and `#filter-status` text.

- [ ] **Step 1: Write the failing behavior tests**

  Assert that `All` renders every project, a category renders only matching items, the first filter is selected on startup, cards with URLs have `target="_blank"` and `rel="noopener noreferrer"`, and pending cards do not contain an anchor.

- [ ] **Step 2: Run the test to verify it fails**

  Run: `node --test tests/page.test.mjs`
  Expected: FAIL because `src/app.js` and its rendering behavior do not exist.

- [ ] **Step 3: Implement the minimal controller**

  Import the content module, render the initial full list, bind each filter button with a click handler, update `aria-pressed`, and update a visually quiet live status message. Keep all project text in the data module.

- [ ] **Step 4: Run the behavior tests to verify they pass**

  Run: `node --test tests/page.test.mjs`
  Expected: PASS.

### Task 4: Add static validation and local verification

**Files:**
- Create: `package.json`
- Create: `.gitignore`
- Create: `README.md`
- Modify: `tests/content.test.mjs`
- Modify: `tests/page.test.mjs`

**Interfaces:**
- `npm test` runs all Node tests.
- `npm run serve` starts a local HTTP server on port 4173.

- [ ] **Step 1: Add project scripts and documentation**

  Define `"test": "node --test tests/*.test.mjs"` and `"serve": "python3 -m http.server 4173"`. Document local preview, content source boundaries and the no-publish rule.

- [ ] **Step 2: Run automated checks**

  Run: `npm test`
  Expected: PASS with no warnings.

- [ ] **Step 3: Run static checks**

  Run: `git diff --check` and `node /Users/macbook/.codex/skills/kill-ai-slop/scripts/scan.mjs . --exclude=node_modules --exclude=dist --exclude=build --exclude=.git`
  Expected: no whitespace errors and no new slop signals in the production source.

- [ ] **Step 4: Verify the local HTTP output**

  Run: `python3 -m http.server 4173` from `tech-for-good-site/`, then inspect the page through a browser at `http://localhost:4173/`.
  Expected: the static page loads without console errors, supplied links are visible, pending items are text-only, and no horizontal page overflow is present.

- [ ] **Step 5: Commit the completed local site**

  Run: `git add . && git commit -m "feat: build tech for good directory"`
