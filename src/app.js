// Carry the page's build version to dependencies as well as the entry script.
const assetVersion = new URL(import.meta.url).search;
const {
  categories,
  categoryDescriptions,
  getProjectsByCategory,
  projects,
} = await import(`./content.js${assetVersion}`);
const { getPresentation, initialisePreviewFallbacks, renderPreview } = await import(`./presentation.js${assetVersion}`);
const { featuredProjectIds, resolveSelection } = await import(`./portfolio.js${assetVersion}`);

export function selectProjects(category, items = projects) {
  if (category === 'All') return items;
  return getProjectsByCategory(category, items);
}

export function getProjectAction(project) {
  if (project.links?.length) {
    return { kind: 'links', links: project.links };
  }
  if (!project.url) {
    return { kind: 'pending', label: project.ctaLabel };
  }
  return {
    kind: 'link',
    label: project.ctaLabel,
    url: project.url,
    target: '_blank',
    rel: 'noopener noreferrer',
  };
}

export function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'agent-card';
  card.dataset.category = project.category;
  card.dataset.projectId = project.id;
  card.dataset.resource = getPresentation(project).resource;
  card.insertAdjacentHTML('afterbegin', renderPreview(project));

  const meta = document.createElement('div');
  meta.className = 'card-meta';
  const kind = document.createElement('span');
  kind.className = 'card-type';
  const marker = document.createElement('span');
  marker.className = 'type-marker';
  marker.setAttribute('aria-hidden', 'true');
  kind.append(marker, getPresentation(project).label);
  const status = document.createElement('strong');
  status.textContent = project.status;
  meta.append(kind, ` · `, status);

  const title = document.createElement('h3');
  title.textContent = project.title;

  const subtitle = document.createElement('p');
  subtitle.className = 'subtitle';
  subtitle.textContent = project.subtitle;

  const description = document.createElement('p');
  description.className = 'description';
  description.textContent = project.description;

  const bottom = document.createElement('div');
  bottom.className = 'card-bottom';
  const metric = document.createElement('span');
  metric.className = 'metric';
  metric.textContent = project.metric;
  bottom.append(metric);

  const action = getProjectAction(project);
  if (action.kind === 'links') {
    for (const destination of action.links) {
      const link = document.createElement('a');
      link.className = 'card-link';
      link.textContent = destination.label;
      link.href = destination.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      bottom.append(link);
    }
  } else if (action.kind === 'link') {
    const link = document.createElement('a');
    link.className = 'card-link';
    link.textContent = action.label;
    link.href = action.url;
    link.target = action.target;
    link.rel = action.rel;
    bottom.append(link);
  } else {
    const pending = document.createElement('span');
    pending.className = 'pending';
    pending.textContent = action.label;
    bottom.append(pending);
  }

  card.append(meta, title, subtitle, description, bottom);
  return card;
}

export function renderProjects(items, mount) {
  mount.replaceChildren(...items.map(createProjectCard));
  initialisePreviewFallbacks(mount);
}

function renderFilters(filterMount, onSelect) {
  filterMount.replaceChildren();
  for (const [index, category] of categories.entries()) {
    const button = document.createElement('button');
    button.className = `filter${index === 0 ? ' active' : ''}`;
    button.type = 'button';
    button.dataset.category = category;
    button.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
    button.append(category);
    const count = document.createElement('span');
    count.className = 'filter-count';
    count.textContent = selectProjects(category).length;
    button.append(count);
    button.addEventListener('click', () => onSelect(category));
    filterMount.append(button);
  }
}

function initialise() {
  const list = document.getElementById('project-list');
  const filterMount = document.getElementById('category-filters');
  const description = document.getElementById('category-description');
  const status = document.getElementById('filter-status');
  const count = document.getElementById('directory-count');
  if (!list || !filterMount) return;

  const featuredList = document.getElementById('selected-work');
  const featuredItems = resolveSelection(featuredProjectIds, projects);
  const featuredButtons = document.querySelectorAll('[data-featured-filter]');
  for (const button of featuredButtons) {
    button.addEventListener('click', () => {
      const selected = selectProjects(button.dataset.featuredFilter, featuredItems);
      renderProjects(selected, featuredList);
      for (const other of featuredButtons) {
        other.classList.toggle('active', other === button);
        other.setAttribute('aria-pressed', String(other === button));
      }
      document.getElementById('selection-status').textContent = `${selected.length} selected ${selected.length === 1 ? 'project' : 'projects'}`;
    });
  }

  function revealDirectory() {
    if (window.location.hash === '#directory') document.getElementById('all-work').open = true;
  }
  window.addEventListener('hashchange', revealDirectory);
  revealDirectory();

  function filterProjects(category) {
    const selected = selectProjects(category);
    renderProjects(selected, list);
    for (const button of filterMount.querySelectorAll('.filter')) {
      const isActive = button.dataset.category === category;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    }
    if (description) {
      description.textContent = category === 'All'
        ? 'Tools, frameworks and writing for practical access, animal welfare, responsible AI and telecom systems built for AI agents.'
        : categoryDescriptions[category];
    }
    if (status) {
      status.textContent = `${selected.length} ${selected.length === 1 ? 'item' : 'items'} shown in ${category}.`;
    }
    if (count) count.textContent = `${selected.length} ${selected.length === 1 ? 'resource' : 'resources'}`;
  }

  renderFilters(filterMount, filterProjects);
  for (const route of document.querySelectorAll('[data-featured-category]')) {
    route.addEventListener('click', () => {
      filterProjects(route.dataset.featuredCategory);
    });
  }
  filterProjects('All');
  initialisePreviewFallbacks(document);
}

if (typeof document !== 'undefined') {
  initialise();
}
