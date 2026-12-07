import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { projects } from '../src/content.js';
import { getPresentation, renderPreview, resourceTypes } from '../src/presentation.js';

test('every resource has a preview and its original destinations survive the build', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  for (const project of projects) {
    const presentation = getPresentation(project);
    assert.ok(resourceTypes[presentation.resource]);
    assert.ok(presentation.preview.heading);
    assert.ok(html.includes(renderPreview(project)), `missing static preview: ${project.id}`);
    if (presentation.preview.image) {
      await access(new URL(`../${presentation.preview.image}`, import.meta.url));
      assert.ok(presentation.preview.alt);
    }
  }
});

test('resource types distinguish a plugin prototype from a project prototype', () => {
  const find = (id) => getPresentation(projects.find((project) => project.id === id));
  assert.equal(find('time-travel').resource, 'plugin');
  assert.equal(find('community-animal-records').resource, 'project');
  assert.equal(find('save-tokens-save-water').resource, 'skill');
  assert.equal(find('indian-ai-lawyer').resource, 'agent');
  assert.equal(find('the-bss-is-becoming-an-operating-system-for-ai-agents').resource, 'writing');
});

test('editorial previews escape text instead of interpreting markup', () => {
  const preview = renderPreview({ id: 'custom', category: 'Writing', title: '<img src=x onerror="alert(1)">', type: 'framework' });
  assert.ok(preview.includes('&lt;img'));
  assert.ok(!preview.includes('<img'));
});

test('the directory appears before the long about and credibility sections', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.ok(html.indexOf('id="directory"') < html.indexOf('id="about"'));
  assert.ok(html.indexOf('id="directory"') < html.indexOf('class="credibility"'));
});
