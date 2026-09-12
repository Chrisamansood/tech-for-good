import test from 'node:test';
import assert from 'node:assert/strict';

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
    if (!project.url) {
      assert.equal(project.ctaLabel, 'Coming soon');
    }
  }
});

test('All returns every approved project', () => {
  assert.deepEqual(getAllProjects(), projects);
});
