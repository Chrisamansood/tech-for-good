import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const base = 'https://chrisamansood.com';
const edition = '2026-12-17';
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const date = s => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(s));
export async function buildWriting(root) {
  const source = resolve(root, 'src/writing');
  const output = resolve(root, 'writing');
  const items = JSON.parse(await readFile(resolve(source, 'manifest.json'), 'utf8'))
    .sort((a,b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  const topics = ['AI at work', 'Telecom AI', 'AI security', 'Predictions'];
  const mast = `<a class="skip" href="#main">Skip to content</a>
<header class="mast"><div class="wrap bar"><a class="brand" href="/"><b>c.</b> Chrisaman Sood</a><nav aria-label="Site"><a href="/#work">My work</a><a href="/writing/" aria-current="page">Writing</a><a href="/#about">About me</a></nav></div></header>`;
  const foot = `<footer class="wrap"><span>Chrisaman Sood</span><a href="/">Back to home</a></footer>`;
  const shell = (title, description, path, content, structured = null) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | Chrisaman Sood</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${base}${path}"><link rel="stylesheet" href="/writing/writing.css">
${structured ? `<script type="application/ld+json">${JSON.stringify(structured).replaceAll('<','\\u003c')}</script>` : ''}
</head><body>${mast}${content}${foot}</body></html>`;
  const row = x => `<li data-topic="${esc(x.topic)}"><a href="/writing/${x.slug}/"><time datetime="${x.date}">${date(x.date)}</time><strong>${esc(x.title)}</strong><small>${x.format} · ${esc(x.topic)}</small><span aria-hidden="true">→</span></a></li>`;
  await mkdir(output, { recursive: true });
  await writeFile(resolve(output, 'writing.css'), (await readFile(resolve(source, 'writing.css'), 'utf8')) + `
.prose h2,.prose h3,.prose h4,.prose h5 { margin: 1.4em 0 .5em; line-height: 1.2; }
.prose p,.prose ul,.prose ol,.prose blockquote,.prose figure,.prose pre { margin: 0 0 1em; }
.prose img { max-width: 100%; height: auto; } .prose figure img { display: block; }
.prose blockquote { border-left: 3px solid #985871; padding-left: 1em; }
.prose table { display: block; overflow-x: auto; border-collapse: collapse; }
.prose td,.prose th { border: 1px solid #b6b9b2; padding: .4em; }
.prose pre { overflow-x: auto; } .prose a { overflow-wrap: anywhere; }
.prose figcaption { font-family: var(--sans); } 
`);
  const featured = items.find(x => x.slug.includes('org-chart')) || items[0];
  const index = `<main id="main" class="wrap">
<div class="titleband"><h1>Writing<span>.</span></h1><p>Articles and whitepapers on AI at work, telecom, and the future of digital organizations.</p></div>
<section class="feature"><div class="feature-copy"><p class="kicker"><i></i> Featured · ${featured.format} · ${esc(featured.topic)}</p><h2><a href="/writing/${featured.slug}/">${esc(featured.title)}</a></h2><p class="deck">Give an agent a name and a seat on the team. Who takes responsibility for its work?</p><div class="feature-foot"><a class="read" href="/writing/${featured.slug}/">Read the article <span>→</span></a><time datetime="${featured.date}">${date(featured.date)}</time></div></div><figure class="cover"><img src="/assets/previews/digital-employees.png" alt="Illustration of Chris’s named AI team members"></figure></section>
<section class="collection"><div class="collection-head"><h2>Articles &amp; whitepapers</h2>
<div class="topics" role="group" aria-label="Filter writing by topic" hidden>${['All writing', ...topics].map((t,i)=>`<button type="button" aria-pressed="${i===0}">${t}</button>`).join('')}</div></div>
<p class="sr" id="status" aria-live="polite"></p><ul class="rows">${items.map(row).join('\n')}</ul></section></main>
<script>
const filters = document.querySelector('.topics');
const rows = [...document.querySelectorAll('.rows li')];
filters.hidden = false;
filters.addEventListener('click', event => {
 const button = event.target.closest('button'); if (!button) return;
 for (const b of filters.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === button));
 for (const row of rows) row.hidden = button.textContent !== 'All writing' && row.dataset.topic !== button.textContent;
 document.querySelector('#status').textContent = rows.filter(r => !r.hidden).length + ' pieces shown';
});
</script>`;
  await writeFile(resolve(output, 'index.html'), shell('Writing', 'Articles and whitepapers by Chrisaman Sood on AI, telecom and technology predictions.', '/writing/', index));
  for (const x of items) {
    const folder = resolve(output, x.slug);
    await mkdir(folder, { recursive: true });
    const body = await readFile(resolve(source, x.slug + '.html'), 'utf8');
    const path = '/writing/' + x.slug + '/';
    let n = 0;
    const anchored = body.replace(/<h([23])>/g, (_,level)=>`<h${level} id="section-${++n}">`);
    const nav = [...body.matchAll(/<h([23])>/g)].slice(0,12).map((_,i)=>`<a href="#section-${i+1}">Section ${i+1}</a>`).join('');
    const content = `<main id="main"><article><header class="article-head wrap">
<a class="back" href="/writing/">← All writing</a><p class="kicker"><i></i> ${x.format} · ${esc(x.topic)}</p>
<h1>${esc(x.title)}</h1><div class="byline"><img src="/assets/chrisaman-sood.jpg" alt="" width="42" height="42"><div><a href="/#about">Chrisaman Sood</a>
<p>Originally published on <a href="${esc(x.url)}">Medium</a> on <time datetime="${x.date}">${date(x.date)}</time>. Republished here on <time datetime="${edition}">${date(edition)}</time>.</p></div></div></header>
<div class="paper"><div class="wrap reading-grid"><aside><nav aria-label="In this piece"><p class="kicker">In this piece</p>${nav || '<a href="#text">Read the text</a>'}</nav></aside>
<div class="prose" id="text">${anchored}<p><a href="${esc(x.url)}">View the original on Medium ↗</a></p><p><a href="/writing/">← All writing</a></p></div></div></div></article></main>`;
    const description = `${x.title} — ${x.format.toLowerCase()} by Chrisaman Sood on ${x.topic.toLowerCase()}.`;
    const data = { '@context':'https://schema.org', '@type': x.format === 'Article' ? 'BlogPosting' : 'Article',
      headline:x.title, description, author:{'@type':'Person',name:'Chrisaman Sood',url:base+'/#about'},
      datePublished:edition, dateModified:edition, mainEntityOfPage:base+path, url:base+path,
      isBasedOn:x.url, citation:x.url };
    await writeFile(resolve(folder,'index.html'), shell(x.title, description, path, content, data));
  }
  const urls = ['/', '/writing/', ...items.map(x=>'/writing/'+x.slug+'/')];
  await writeFile(resolve(root,'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(p=>`  <url><loc>${base}${p}</loc></url>`).join('\n') + '\n</urlset>\n');
}
