import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
const json = async path => JSON.parse(await read(path));
test('SEO metadata, topic pages, author and editorial Q&As are consistent', async () => {
  const items = await json('src/writing/manifest.json');
  const seo = await json('src/writing/seo.json');
  const faq = await json('src/writing/faq.json');
  const topics = await json('src/writing/topics.json');
  const sitemap = await read('sitemap.xml');
  assert.equal(Object.keys(seo).length, items.length);
  assert.equal(new Set(Object.values(seo).map(x=>x[1])).size, items.length);
  for (const item of items) {
    const page = await read('writing/' + item.slug + '/index.html');
    assert.ok(seo[item.id]?.every(Boolean));
    assert.ok(topics.some(t=>t.name===item.topic));
    assert.ok(page.includes('href="/author/chrisaman-sood/"'));
    assert.ok(page.includes('Related writing'));
    assert.equal(page.includes('Editorial summary · Added for this edition'), Boolean(faq[item.id]?.length));
    assert.ok(!page.includes('name="keywords"'));
  }
  for (const topic of topics) {
    const page = await read('writing/topics/' + topic.slug + '/index.html');
    assert.ok(page.includes(topic.description));
    const count = items.filter(x=>x.topic===topic.name).length;
    assert.equal(sitemap.includes('/writing/topics/' + topic.slug + '/'), count >= 5);
    assert.equal(page.includes('content="noindex,follow"'), count < 5);
  }
  assert.ok(sitemap.includes('/author/chrisaman-sood/'));
  assert.ok((await read('author/chrisaman-sood/index.html')).includes('Chrisaman Sood'));
});
