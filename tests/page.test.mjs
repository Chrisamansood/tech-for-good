import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const pagePath = new URL('../index.html', import.meta.url);

test('page contains accessible semantic regions and a readable project list', async () => {
  const html = await readFile(pagePath, 'utf8');
  for (const marker of [
    '<main',
    '<header',
    '<nav',
    'id="hero-title"',
    'aria-label="Credibility"',
    'id="category-filters"',
    'id="project-list"',
    '<footer',
    '<noscript',
  ]) {
    assert.ok(html.includes(marker), `expected ${marker} in index.html`);
  }
});

test('page metadata identifies the Tech for Good directory', async () => {
  const html = await readFile(pagePath, 'utf8');
  assert.match(html, /<title>Tech for Good \| Chrisaman Sood<\/title>/);
  assert.match(html, /name="description"/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /rel="canonical"/);
});
