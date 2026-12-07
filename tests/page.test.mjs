import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const pagePath = new URL('../index.html', import.meta.url);

test('styles and application share a build version to refresh cached deployments', async () => {
  const html = await readFile(pagePath, 'utf8');
  const styleVersion = html.match(/styles\.css\?v=([a-f0-9]{12})/);
  const appVersion = html.match(/src\/app\.js\?v=([a-f0-9]{12})/);
  assert.ok(styleVersion, 'stylesheet must have a build version');
  assert.ok(appVersion, 'application must have a build version');
  assert.equal(styleVersion[1], appVersion[1]);
});

test('page contains accessible semantic regions and a readable project list', async () => {
  const html = await readFile(pagePath, 'utf8');
  for (const marker of [
    '<main',
    '<header',
    '<nav',
    'id="hero-title"',
    'id="about-title"',
    'class="type-marker"',
    'aria-label="Credibility"',
    'id="category-filters"',
    'id="project-list"',
    '<footer',
    '<noscript',
  ]) {
    assert.ok(html.includes(marker), `expected ${marker} in index.html`);
  }
});

test('page includes the corrected and newly linked destinations', async () => {
  const html = await readFile(pagePath, 'utf8');
  for (const href of [
    'g-682b1da940d88191b3169bff1b3b6eff-careforstrays-abc-rule-guide',
    'g-68cfb7c060e08191be022baa476e4ae2-dyslexia-practice-planner',
    'concepts/saarthi-live-mission/',
    'g-TMBlSRblS-krishna-ai-the-eternal-companion-and-gita-tutor',
    'chris-ai-productivity/tree/main/skills/save-tokens-save-water',
    'how-to-save-ai-tokens-and-the-planet-91d0ab20faa3',
    'the-agentic-os-for-bss-09d50912f4b4',
    'camara-api-is-dead-unless-genai-gives-it-a-new-life-fd9691ebc0bd',
    'rcrwireless.com/20250725/6g/6g-ai-agents',
  ]) {
    assert.ok(html.includes(href), `expected ${href} in index.html`);
  }
  assert.ok(html.includes('Built with QRB, Hyderabad and Bridging Rainbow Foundation, Kolkata'));
  assert.ok(html.includes('US 9,467,852'));
  assert.ok(html.includes('US 9,936,082'));
  assert.doesNotMatch(html, /linkedin\.com\/in\/chrissood(?!uk)/);
});

test('page metadata identifies the Tech for Good directory', async () => {
  const html = await readFile(pagePath, 'utf8');
  assert.match(html, /<title>Tech for Good \| Chrisaman Sood<\/title>/);
  assert.match(html, /name="description"/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /rel="canonical"/);
});
