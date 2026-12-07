import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

import { categories, getProjectsByCategory, projects } from '../src/content.js';
import { getPresentation, renderPreview } from '../src/presentation.js';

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

const template = await readFile(resolve(root, 'src/template.html'), 'utf8');
const assetSources = await Promise.all(
  ['styles.css', 'src/app.js', 'src/content.js', 'src/presentation.js']
    .map((path) => readFile(resolve(root, path))),
);
const assetHash = createHash('sha256');
for (const source of assetSources) assetHash.update(source);
const buildVersion = assetHash.digest('hex').slice(0, 12);
const html = template
  .replaceAll('__BUILD_VERSION__', buildVersion)
  .replace('__COUNT__', projects.length)
  .replace('__FILTERS__', categories.map(renderFilter).join('\n'))
  .replace('__PROJECTS__', projects.map(renderProject).join('\n'));

await writeFile(resolve(root, 'index.html'), html);
