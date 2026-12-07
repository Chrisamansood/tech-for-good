import test from 'node:test';
import assert from 'node:assert/strict';
import { getProjectAction } from '../src/app.js';

import {
  categories,
  getAllProjects,
  getProjectsByCategory,
  projects,
} from '../src/content.js';

test('publishes the approved category order', () => {
  assert.deepEqual(categories, [
    'All',
    'Civic Help',
    'Learning & Accessibility',
    'Animals',
    'Telecom AI',
    'Responsible AI',
    'Open Tools',
    'Writing',
    'Reflection',
  ]);
});

test('keeps project ids unique and display order stable within categories', () => {
  const ids = projects.map((project) => project.id);
  assert.equal(new Set(ids).size, ids.length);

  for (const category of categories.slice(1)) {
    const orders = getProjectsByCategory(category).map((project) => project.order);
    assert.deepEqual(orders, [...orders].sort((a, b) => a - b));
  }
});

test('allows only absolute destinations and leaves pending links inactive', () => {
  for (const project of projects) {
    if (project.url) {
      assert.match(project.url, /^https:\/\//);
    }
    for (const link of project.links ?? []) {
      assert.match(link.url, /^https:\/\//);
    }
    if (!project.url) {
      if (!project.links?.length) {
        assert.deepEqual(getProjectAction(project), { kind: 'pending', label: project.ctaLabel });
      }
    }
  }
});

test('includes the supplied destination corrections and article additions', () => {
  assert.equal(
    projects.find((project) => project.id === 'careforstrays-abc-guide').url,
    'https://chatgpt.com/g/g-682b1da940d88191b3169bff1b3b6eff-careforstrays-abc-rule-guide',
  );
  assert.equal(
    projects.find((project) => project.id === 'dyslexia-practice-planner').url,
    'https://chatgpt.com/g/g-68cfb7c060e08191be022baa476e4ae2-dyslexia-practice-planner',
  );
  assert.equal(
    projects.find((project) => project.id === 'saarthi').url,
    'https://chrisamansood.github.io/concepts/saarthi-live-mission/',
  );
  assert.equal(
    projects.find((project) => project.id === 'gita-tutor').url,
    'https://chatgpt.com/g/g-TMBlSRblS-krishna-ai-the-eternal-companion-and-gita-tutor',
  );

  const saveTokens = projects.find((project) => project.id === 'save-tokens-save-water');
  assert.deepEqual(saveTokens.links.map((link) => link.url), [
    'https://github.com/Chrisamansood/chris-ai-productivity/tree/main/skills/save-tokens-save-water',
    'https://medium.com/@chrisamansood/how-to-save-ai-tokens-and-the-planet-91d0ab20faa3',
  ]);
  for (const id of [
    'the-bss-is-becoming-an-operating-system-for-ai-agents',
    'how-to-save-ai-tokens-and-the-planet',
    'camara-api-is-dead-unless-genai-gives-it-a-new-life',
    'rcr-wireless-6g-ai-agents',
  ]) {
    assert.ok(projects.find((project) => project.id === id), `missing ${id}`);
  }
});

test('All returns every approved project', () => {
  assert.deepEqual(getAllProjects(), projects);
});
