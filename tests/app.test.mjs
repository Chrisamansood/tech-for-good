import test from 'node:test';
import assert from 'node:assert/strict';

import { getAllProjects, getProjectKind, projects } from '../src/content.js';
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
  const project = projects.find((item) => item.id === 'agent-safety-self-check');
  assert.deepEqual(getProjectAction(project), {
    kind: 'pending',
    label: 'Coming soon',
  });
});

test('getProjectAction preserves multiple destinations for a project', () => {
  const project = projects.find((item) => item.id === 'save-tokens-save-water');
  assert.deepEqual(getProjectAction(project), {
    kind: 'links',
    links: project.links,
  });
});

test('getProjectKind provides a clear monochrome card type', () => {
  assert.equal(getProjectKind(projects.find((item) => item.id === 'indian-ai-lawyer')), 'Custom GPT');
  assert.equal(getProjectKind(projects.find((item) => item.id === 'community-animal-records')), 'Prototype');
  assert.equal(getProjectKind(projects.find((item) => item.id === 'agent-safety-self-check')), 'Prototype');
  assert.equal(getProjectKind(projects.find((item) => item.id === 'save-tokens-save-water')), 'Skill');
  assert.equal(getProjectKind(projects.find((item) => item.id === 'the-bss-is-becoming-an-operating-system-for-ai-agents')), 'Article');
});
