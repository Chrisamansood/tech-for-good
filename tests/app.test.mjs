import test from 'node:test';
import assert from 'node:assert/strict';

import { getAllProjects, projects } from '../src/content.js';
import { getProjectAction, selectProjects } from '../src/app.js';

test('selectProjects returns the complete directory for All', () => {
  assert.deepEqual(selectProjects('All', projects), getAllProjects());
});

test('selectProjects returns only matching category items in order', () => {
  const result = selectProjects('Animals', projects);
  assert.equal(result.length, 2);
  assert.deepEqual(result.map((project) => project.title), [
    'CareForStrays — ABC Guide',
    'Community Animal Records',
  ]);
});

test('getProjectAction creates a safe external-link contract', () => {
  const project = projects.find((item) => item.id === 'atlas');
  assert.deepEqual(getProjectAction(project), {
    kind: 'link',
    label: 'View ATLAS',
    url: 'https://github.com/Chrisamansood/ATLAS',
    target: '_blank',
    rel: 'noopener noreferrer',
  });
});

test('getProjectAction makes pending destinations non-clickable', () => {
  const project = projects.find((item) => item.id === 'gita-tutor');
  assert.deepEqual(getProjectAction(project), {
    kind: 'pending',
    label: 'Coming soon',
  });
});
