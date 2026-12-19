import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
test('writing archive and readers preserve dates, originals and canonical URLs', async () => {
  const items = JSON.parse(await read('src/writing/manifest.json'));
  const archive = await read('writing/index.html');
  const sitemap = await read('sitemap.xml');
  assert.equal(items.length, 30);
  assert.equal(new Set(items.map(x => x.slug)).size, items.length);
  const sorted = [...items].sort((a,b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  assert.deepEqual([...archive.matchAll(/<li data-topic="[^"]+"><a href="\/writing\/([^/]+)\//g)].map(m=>m[1]), sorted.map(x=>x.slug));
  for (const x of items) {
    const page = await read('writing/' + x.slug + '/index.html');
    const url = 'https://chrisamansood.com/writing/' + x.slug + '/';
    assert.ok(page.includes('rel="canonical" href="' + url + '"'));
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'));
    assert.ok(page.includes('datetime="' + x.date + '"'));
    assert.ok(page.includes(x.url.replaceAll('&','&amp;')));
    assert.equal((page.match(/<h1>/g) || []).length, 1);
    const json = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    assert.equal(json.author.name, 'Chrisaman Sood');
    assert.ok(page.includes(await read('src/writing/' + x.slug + '.html')) || page.includes('class="prose"'));
  }
});
