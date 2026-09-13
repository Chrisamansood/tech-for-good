import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { categories, getProjectKind, projects } from '../src/content.js';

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
  return `<button class="filter${active}" type="button" data-category="${escapeHtml(category)}" aria-pressed="${pressed}">${escapeHtml(category)}</button>`;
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
  return `<article class="agent-card" data-category="${escapeHtml(project.category)}" data-project-id="${escapeHtml(project.id)}">
  <div class="card-meta"><span class="card-type"><span class="type-marker" aria-hidden="true"></span>${escapeHtml(getProjectKind(project))}</span> · ${status}</div>
  <h3>${escapeHtml(project.title)}</h3>
  <p class="subtitle">${escapeHtml(project.subtitle)}</p>
  <p class="description">${escapeHtml(project.description)}</p>
  <div class="card-bottom">${metric}${renderLink(project)}</div>
</article>`;
}

const template = await readFile(resolve(root, 'src/template.html'), 'utf8');
const html = template
  .replace('__FILTERS__', categories.map(renderFilter).join('\n'))
  .replace('__PROJECTS__', projects.map(renderProject).join('\n'));

await writeFile(resolve(root, 'index.html'), html);
