import { buildWriting } from './build-writing.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

import { categories, getProjectsByCategory, projects } from '../src/content.js';
import { getPresentation, renderPreview } from '../src/presentation.js';
import { featuredProjectIds, featuredWritingIds, featuredCategories, resolveSelection, videos } from '../src/portfolio.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderFilter(category, index) {
  const pressed = index === 0 ? 'true' : 'false';
  const active = index === 0 ? ' active' : '';
  return `<button class="filter${active}" type="button" data-category="${escapeHtml(category)}" aria-pressed="${pressed}">${escapeHtml(category)}<span class="filter-count">${getProjectsByCategory(category).length}</span></button>`;
}

function renderLink(project) {
  if (project.links?.length) {
    return project.links.map((link) => `<a class="card-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`).join('');
  }
  if (!project.url) return `<!-- deslop-ignore-next-line 23 -->\n<span class="pending">${escapeHtml(project.ctaLabel)}</span>`;
  return `<a class="card-link" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.ctaLabel)}</a>`;
}

function renderProject(project) {
  const metric = project.metric ? `<span class="metric">${escapeHtml(project.metric)}</span>` : '<span class="metric"></span>';
  const status = project.status === 'Coming soon'
    ? `<!-- deslop-ignore-next-line 23 -->\n<strong>${escapeHtml(project.status)}</strong>`
    : `<strong>${escapeHtml(project.status)}</strong>`;
  return `<article class="agent-card" data-category="${escapeHtml(project.category)}" data-project-id="${escapeHtml(project.id)}" data-resource="${getPresentation(project).resource}">
  ${renderPreview(project)}
  <div class="card-meta"><span class="card-type"><span class="type-marker" aria-hidden="true"></span>${escapeHtml(getPresentation(project).label)}</span> · ${status}</div>
  <h3>${escapeHtml(project.title)}</h3>
  <p class="subtitle">${escapeHtml(project.subtitle)}</p>
  <p class="description">${escapeHtml(project.description)}</p>
  <div class="card-bottom">${metric}${renderLink(project)}</div>
</article>`;
}

function renderVideo(video) {
  const title = escapeHtml(video.title);
  const url = `https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`;
  return `<article class="agent-card video-card" data-resource="video">
  <a class="card-preview video-preview has-image" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${title} on YouTube">
    <div class="preview-cover" aria-hidden="true"><span class="preview-label">Video</span><p class="preview-heading">${title}</p><span class="preview-footer">Watch on YouTube</span></div>
    <img class="preview-image" src="https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg" alt="YouTube thumbnail for ${title}" width="480" height="360" loading="lazy" decoding="async"><span class="play" aria-hidden="true">▶</span>
  </a>
  <div class="card-meta"><span class="card-type">Video</span>${video.duration ? ` · <strong>${escapeHtml(video.duration)}</strong>` : ''}</div>
  <h3>${title}</h3><p class="subtitle">${escapeHtml(video.subtitle)}</p><p class="description">${escapeHtml(video.description)}</p>
  <div class="card-bottom"><a class="card-link" href="${url}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div>
</article>`;
}

const template = await readFile(resolve(root, 'src/template.html'), 'utf8');
const assetSources = await Promise.all(
  ['styles.css', 'src/app.js', 'src/content.js', 'src/presentation.js', 'src/portfolio.js', 'src/template.html']
    .map((path) => readFile(resolve(root, path))),
);
const assetHash = createHash('sha256');
for (const source of assetSources) assetHash.update(source);
const buildVersion = assetHash.digest('hex').slice(0, 12);
const html = template
  .replaceAll('__BUILD_VERSION__', buildVersion)
  .replaceAll('__COUNT__', projects.length)
  .replace('__FEATURED_COUNT__', featuredProjectIds.length)
  .replace('__FEATURED_FILTERS__', featuredCategories.map((category, index) => `<button type="button" class="filter${index === 0 ? ' active' : ''}" data-featured-filter="${escapeHtml(category)}" aria-pressed="${index === 0}">${escapeHtml(category)}</button>`).join('\n'))
  .replace('__FEATURED_PROJECTS__', resolveSelection(featuredProjectIds, projects).map(renderProject).join('\n'))
  .replace('__WRITING__', resolveSelection(featuredWritingIds, projects).map(renderProject).join('\n'))
  .replace('__VIDEOS__', videos.map(renderVideo).join('\n'))
  .replace('__FILTERS__', categories.map(renderFilter).join('\n'))
  .replace('__PROJECTS__', projects.map(renderProject).join('\n'));

await writeFile(resolve(root, 'index.html'), html);

await buildWriting(root);
