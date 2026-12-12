import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const readPage = () => readFile(new URL('../index.html', import.meta.url), 'utf8');

test('the portfolio adds a personal introduction and curated work without hiding the existing collection from static readers', async () => {
  const html = await readPage();
  assert.match(html, /I build <span>free AI agents<\/span>/);
  assert.match(html, /alt="Black-and-white portrait of Chrisaman Sood"/);
  assert.ok(html.includes('id="selected-work"'));
  assert.ok(html.includes('id="all-work"'));
  assert.ok(html.indexOf('id="selected-work"') < html.indexOf('id="project-list"'));
  // These existing resources must survive the portfolio curation.
  const directory = html.slice(html.indexOf('id="project-list"'), html.indexOf('</details>'));
  for (const id of ['indian-ai-lawyer', 'dyslexia-practice-planner', 'gita-tutor', 'rcr-wireless-6g-ai-agents', 'saarthi']) {
    assert.ok(directory.includes(`data-project-id="${id}"`), `directory lost ${id}`);
  }
});

test('public videos have real destinations and the page contains no local preview or file paths', async () => {
  const html = await readPage();
  for (const id of ['-8-uMszK1ys', '4N9l8-YGtxA', 'oWvCEKGyQiE']) {
    assert.ok(html.includes(`https://www.youtube.com/watch?v=${id}`));
  }
  assert.doesNotMatch(html, /127\.0\.0\.1|localhost|\/Users\/macbook|Local sample for review|noindex/);
});
