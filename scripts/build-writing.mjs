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
  const topicData = JSON.parse(await readFile(resolve(source, 'topics.json'), 'utf8'));
  const topics = topicData.map(t => t.name);
  const seo = JSON.parse(await readFile(resolve(source, 'seo.json'), 'utf8'));
  const summaries = JSON.parse(await readFile(resolve(source, 'summaries.json'), 'utf8'));
  const faq = JSON.parse(await readFile(resolve(source, 'faq.json'), 'utf8'));
  const author = JSON.parse(await readFile(resolve(source, 'author.json'), 'utf8'));
  const authorPath = '/author/chrisaman-sood/';
  const person = { '@type':'Person', '@id':base + authorPath + '#person', name:author.name, url:base + authorPath,
    ...(author.jobTitle ? {jobTitle:author.jobTitle} : {}), ...(author.worksFor ? {worksFor:{'@type':'Organization',name:author.worksFor}} : {}),
    description:author.bio, knowsAbout:author.knowsAbout, sameAs:author.sameAs };
  const breadcrumb = entries => ({'@context':'https://schema.org','@type':'BreadcrumbList',
    itemListElement:entries.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:base+path}))});
  const topicPath = name => '/writing/topics/' + topicData.find(t => t.name === name).slug + '/';
  const topicLinks = `<nav class="topic-links" aria-label="Browse topics">${topicData.map(t => `<a href="${topicPath(t.name)}">${esc(t.name)}</a>`).join('')}</nav>`;
  const mast = `<a class="skip" href="#main">Skip to content</a>
<header class="mast"><div class="wrap bar"><a class="brand" href="/"><b>c.</b> Chrisaman Sood</a><nav aria-label="Site"><a href="/#work">My work</a><a href="/writing/" aria-current="page">Writing</a><a href="${authorPath}">About me</a></nav></div></header>`;
  const foot = `<footer class="wrap"><span>Chrisaman Sood</span><a href="/">Back to home</a></footer>`;
  const shell = (title, description, path, content, structured = null, options = {}) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}${options.exactTitle ? '' : ' | Chrisaman Sood'}</title><meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)} | Chrisaman Sood">
<meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${base}${path}">
<meta property="og:type" content="${options.published ? 'article' : 'website'}"><meta property="og:image" content="${esc(options.image || base + '/assets/chrisaman-sood.jpg')}">
<meta property="og:site_name" content="Tech for Good"><meta name="twitter:card" content="summary_large_image">
${options.published ? `<meta property="article:published_time" content="${options.published}"><meta property="article:author" content="${base}/author/chrisaman-sood/">` : ''}
${options.noindex ? '<meta name="robots" content="noindex,follow">' : ''}
<link rel="alternate" type="application/atom+xml" title="Chrisaman Sood writing" href="/feed.xml">
<link rel="canonical" href="${base}${path}"><link rel="stylesheet" href="/writing/writing.css">
${structured ? `<script type="application/ld+json">${JSON.stringify(structured).replaceAll('<','\\u003c')}</script>` : ''}
${(options.extra || []).map(d=>`<script type="application/ld+json">${JSON.stringify(d).replaceAll('<','\\u003c')}</script>`).join('\n')}
</head><body>${path === '/writing/' ? mast : mast.replace(' aria-current="page"', '')}${content}${foot}</body></html>`;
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
.topic-links { display:flex; flex-wrap:wrap; gap:10px; margin: 18px 0; }
.topic-links a { border:1px solid var(--rule); border-radius:20px; padding:7px 13px; font-size:14px; }
.editorial,.related { border-top:1px solid #b6b9b2; margin-top:2em; padding-top:1em; }
.editorial .kicker { color:#77445b; font-family:var(--mono); font-size:11px; }
.author-portrait { width:110px; height:110px; border-radius:50%; object-fit:cover; margin:12px 0; }
`);
  const featured = items.find(x => x.slug.includes('org-chart')) || items[0];
  const index = `<main id="main" class="wrap">
<div class="titleband"><h1>Writing<span>.</span></h1><p>Articles and whitepapers on AI at work, telecom, and the future of digital organizations.</p></div>
<section class="feature"><div class="feature-copy"><p class="kicker"><i></i> Featured · ${featured.format} · ${esc(featured.topic)}</p><h2><a href="/writing/${featured.slug}/">${esc(featured.title)}</a></h2><p class="deck">Give an agent a name and a seat on the team. Who takes responsibility for its work?</p><div class="feature-foot"><a class="read" href="/writing/${featured.slug}/">Read the article <span>→</span></a><time datetime="${featured.date}">${date(featured.date)}</time></div></div><figure class="cover"><img src="/assets/previews/digital-employees.png" alt="Illustration of Chris’s named AI team members"></figure></section>
<section class="collection">${topicLinks}<div class="collection-head"><h2>Articles &amp; whitepapers</h2>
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
  for (const t of topicData) {
    const path = topicPath(t.name);
    const folder = resolve(root, '.' + path);
    await mkdir(folder, { recursive: true });
    const content = `<main id="main" class="wrap"><div class="titleband"><h1>${esc(t.name)}<span>.</span></h1></div><p class="standfirst">${esc(t.description)}</p><div class="topic-intro">${esc(t.intro)}</div>
<p><a href="/writing/">← All writing</a></p><section class="collection"><h2>Articles &amp; whitepapers</h2><ul class="rows">${items.filter(x=>x.topic===t.name).map(row).join('\n')}</ul></section>${topicLinks}</main>`;
    await writeFile(resolve(folder,'index.html'), shell(t.name + ' articles and whitepapers', t.description, path, content, {'@context':'https://schema.org','@type':'CollectionPage',name:t.name,url:base+path}, {noindex:items.filter(x=>x.topic===t.name).length<5,extra:[breadcrumb([['Home','/'],['Writing','/writing/'],[t.name,path]])]}));
  }
  const authorFolder = resolve(root, '.' + authorPath);
  await mkdir(authorFolder, { recursive: true });
  const authorContent = `<main id="main" class="wrap"><div class="article-head"><p class="kicker">Author</p><h1>Chrisaman Sood</h1>
<img class="author-portrait" src="/assets/chrisaman-sood.jpg" alt="Portrait of Chrisaman Sood">
<p class="standfirst">${esc(author.bio)}</p>
${author.publishedIn.length ? `<section><h2>Also published in</h2><ul>${author.publishedIn.map(p=>`<li><a href="${esc(p.url)}">${esc(p.title)}</a> · ${esc(p.outlet)}</li>`).join('')}</ul></section>` : ''}
<p><a href="/#about">About Chrisaman</a> · <a href="https://www.linkedin.com/in/chrisamansood/">LinkedIn</a></p></div>
<section class="collection"><h2>Articles &amp; whitepapers by Chrisaman Sood</h2>${topicLinks}<ul class="rows">${items.map(row).join('\n')}</ul></section></main>`;
  await writeFile(resolve(authorFolder,'index.html'), shell('Chrisaman Sood: writing on agentic AI and telecom BSS', author.bio.split(/(?<=\.) /).slice(0,2).join(' '), authorPath, authorContent, {'@context':'https://schema.org','@type':'ProfilePage',mainEntity:person}, {exactTitle:true}));
  for (const x of items) {
    const folder = resolve(output, x.slug);
    await mkdir(folder, { recursive: true });
    const pageEdition = x.edition || edition;
    const modified = x.modified || pageEdition;
    const meta = seo[x.id];
    if (!meta) throw new Error('Missing SEO metadata for ' + x.id);
    const body = await readFile(resolve(source, x.slug + '.html'), 'utf8');
    const path = '/writing/' + x.slug + '/';
    const aliases = x.id === 'ca6cc6c6a9eb' ? ['why-the-traditional-crm-is-running-out-of-road','what-an-agentic-crm-actually-is','the-five-shifts','three-telecom-examples','how-to-tell-the-real-thing-from-a-repaint'] : [];
    const headings = [];
    const used = new Set(aliases);
    const decode = str => str.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&#x27;/g,"'").replace(/&nbsp;/g,' ').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
    const anchored = body.replace(/<h([23])>([\s\S]*?)<\/h[23]>/g, (_,level,inner)=>{
      const label = decode(inner);
      const stem = label.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'heading';
      let id = stem, suffix = 2;
      while (used.has(id)) id = stem + '-' + suffix++;
      used.add(id);
      const alias = aliases[headings.length];
      headings.push({id,label});
      return `<h${level} id="${id}">${alias ? `<span id="${alias}"></span>` : ''}${inner}</h${level}>`;
    });
    const nav = headings.slice(0,12).map(h=>`<a href="#${h.id}">${esc(h.label)}</a>`).join('');
    const questions = (faq[x.id] || []).map(([q,a])=>`<div><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('');
    const faqSection = questions ? `<section class="editorial"><p class="kicker">Editorial summary · Added for this edition</p><h2>Questions and answers</h2>${questions}</section>` : '';
    const related = Array.isArray(x.related)
      ? x.related.map(id=>items.find(y=>y.id===id)).filter(Boolean)
      : items.filter(y=>y.id!==x.id && y.topic===x.topic)
        .sort((a,b)=>Math.abs(Date.parse(a.date)-Date.parse(x.date))-Math.abs(Date.parse(b.date)-Date.parse(x.date)) || a.id.localeCompare(b.id)).slice(0,3);
    const relatedSection = `<section class="related"><h2>Related writing</h2><ul>${related.map(y=>`<li><a href="/writing/${y.slug}/">${esc(y.title)}</a></li>`).join('')}</ul><p><a href="${topicPath(x.topic)}">More on ${esc(x.topic)} →</a></p></section>`;
    const summary = summaries[x.id];
    if (!summary) throw new Error('Missing summary for ' + x.id);
    const short = `<section class="editorial in-short"><p class="kicker">In short · Summary added December 2026</p><p>${esc(summary)}</p></section>`;
    const content = `<main id="main"><article><header class="article-head wrap">
<a class="back" href="/writing/">← All writing</a><p class="kicker"><i></i> ${x.format} · ${esc(x.topic)}</p>
<h1>${esc(x.title)}</h1><div class="byline"><img src="/assets/chrisaman-sood.jpg" alt="" width="42" height="42"><div><a href="${authorPath}">Chrisaman Sood</a>
<p>Originally published on <a href="${esc(x.url)}">Medium</a> on <time datetime="${x.date}">${date(x.date)}</time>. Republished here on <time datetime="${pageEdition}">${date(pageEdition)}</time>.${x.modified ? ` Updated <time datetime="${modified}">${date(modified)}</time>.` : ''}</p></div></div></header>
<div class="paper"><div class="wrap reading-grid"><aside><nav aria-label="In this piece"><p class="kicker">In this piece</p>${nav || '<a href="#text">Read the text</a>'}</nav></aside>
<div class="prose" id="text">${short}${anchored}${x.id === '48bd69c28332' ? '<section class="editorial"><p>ATLAS here means Agent Trust Layers and Autonomous Security, the author’s framework. It is unrelated to MITRE ATLAS.</p></section>' : ''}${faqSection}${relatedSection}<p><a href="${esc(x.url)}">View the original on Medium ↗</a></p><p><a href="/writing/">← All writing</a></p></div></div></div></article></main>`;
    const description = meta[1];
    const firstImage = body.match(/<img\b[^>]*\bsrc="([^"]+)"/);
    const image = firstImage ? new URL(firstImage[1], base).href : base + '/assets/chrisaman-sood.jpg';
    const data = { '@context':'https://schema.org', '@type': x.format === 'Article' ? 'BlogPosting' : 'Article',
      headline:x.title, description, author:{'@type':'Person','@id':person['@id'],name:author.name,url:base+authorPath},
      datePublished:x.date, dateModified:modified, mainEntityOfPage:base+path, url:base+path,
      image, isBasedOn:x.url, citation:x.url };
    await writeFile(resolve(folder,'index.html'), shell(meta[0], description, path, content, data, {image, published:x.date, extra:[breadcrumb([['Home','/'],['Writing','/writing/'],[x.topic,topicPath(x.topic)],[x.title,path]])]}));
  }
  const newest = items[0].date;
  const urls = [['/',newest], ['/writing/',newest], [authorPath,newest],
    ...topicData.filter(t=>items.filter(x=>x.topic===t.name).length>=5).map(t=>[topicPath(t.name),items.find(x=>x.topic===t.name).date]),
    ...items.map(x=>['/writing/'+x.slug+'/',x.modified || x.edition || edition])];
  await writeFile(resolve(root,'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(([path,modified])=>`  <url><loc>${base}${path}</loc><lastmod>${modified}</lastmod></url>`).join('\n') + '\n</urlset>\n');
  await writeFile(resolve(root,'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://chrisamansood.com/sitemap.xml\n');
  const atomDate = d => d + 'T00:00:00Z';
  const entries = items.map(x=>`<entry><title>${esc(x.title)}</title><id>${base}/writing/${x.slug}/</id><link href="${base}/writing/${x.slug}/"/><published>${atomDate(x.date)}</published><updated>${atomDate(x.modified || x.edition || edition)}</updated><summary>${esc(summaries[x.id])}</summary></entry>`).join('\n');
  await writeFile(resolve(root,'feed.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom"><title>Chrisaman Sood writing</title><id>${base}/writing/</id><link href="${base}/writing/"/><link rel="self" href="${base}/feed.xml"/><updated>${atomDate(items.reduce((latest,x)=> (x.modified || x.edition || edition) > latest ? (x.modified || x.edition || edition) : latest, edition))}</updated><author><name>${esc(author.name)}</name><uri>${base}${authorPath}</uri></author>\n${entries}\n</feed>\n`);
  const homePath = resolve(root, 'index.html');
  const home = await readFile(homePath, 'utf8');
  const homeData = {'@context':'https://schema.org','@graph':[{'@type':'WebSite','@id':base+'/#website',url:base+'/',name:'Tech for Good',publisher:{'@id':person['@id']}},person]};
  await writeFile(homePath, home.replace('</head>', `<link rel="alternate" type="application/atom+xml" title="Chrisaman Sood writing" href="/feed.xml">
<meta property="og:site_name" content="Tech for Good"><meta property="og:image" content="${base}/assets/chrisaman-sood.jpg"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(homeData).replaceAll('<','\\u003c')}</script>\n</head>`));
}
