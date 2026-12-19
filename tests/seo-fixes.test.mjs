import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
const json = async path => JSON.parse(await read(path));
const schemas = html => [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
test('reader dates, social tags, images, headings and breadcrumbs', async () => {
  const items = await json('src/writing/manifest.json');
  for (const item of items) {
    const page = await read('writing/' + item.slug + '/index.html');
    const data = schemas(page);
    assert.equal(data[0].datePublished, item.date);
    assert.equal(data[0].author['@id'], 'https://chrisamansood.com/author/chrisaman-sood/#person');
    assert.ok(data[0].image.startsWith('https://'));
    assert.ok(data.some(d=>d['@type']==='BreadcrumbList'));
    for (const marker of ['property="og:title"', 'property="og:image"', 'In short · Summary added December 2026']) assert.ok(page.includes(marker));
    assert.ok(!page.includes('>Section 1<'));
  }
});
test('local images and crawl files', async () => {
  const items = await json('src/writing/manifest.json');
  for (const item of items) assert.ok(!(await read('writing/' + item.slug + '/index.html')).includes('cdn-images-1.medium.com'));
  const sitemap = await read('sitemap.xml');
  for (const block of sitemap.matchAll(/<url>(.*?)<\/url>/gs)) assert.match(block[1], /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  for (const slug of ['ai-security']) assert.ok(!sitemap.includes('/writing/topics/' + slug + '/'));
  assert.ok(sitemap.includes('/writing/topics/predictions/'));
  assert.match(await read('robots.txt'), /Sitemap: https:\/\/chrisamansood.com\/sitemap.xml/);
  assert.equal((await read('feed.xml')).match(/<entry>/g).length, items.length);
});
test('author and topic structured data', async () => {
  const profile = schemas(await read('author/chrisaman-sood/index.html'))[0];
  assert.equal(profile['@type'], 'ProfilePage');
  assert.ok(profile.mainEntity.sameAs.length);
  for (const topic of await json('src/writing/topics.json')) {
    const data = schemas(await read('writing/topics/' + topic.slug + '/index.html'));
    assert.ok(data.some(d=>d['@type']==='CollectionPage'));
    assert.ok(data.some(d=>d['@type']==='BreadcrumbList'));
    assert.ok(topic.intro.split(/\s+/).length >= 150);
  }
});
