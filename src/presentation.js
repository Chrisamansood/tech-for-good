// Presentation only: factual content and destinations remain in content.js.
export const resourceTypes = {
  agent: 'AI agent',
  skill: 'Skill',
  plugin: 'Plugin',
  project: 'Project / framework',
  writing: 'Writing',
};

const previews = {
  'indian-ai-lawyer': { style: 'prompt', heading: 'Understand your rights.', text: 'Where do I start with a consumer complaint?', label: 'Example question', footer: 'Indian legal information · Plain language' },
  'civic-escalation': { style: 'prompt', heading: 'Find the next step.', text: 'Who should I contact about a local civic problem?', label: 'Example question', footer: 'Identify the authority. Prepare your next step.' },
  'accountability-suite': { style: 'prompt', heading: 'Ask for accountability.', text: 'Help me prepare a clear RTI request.', label: 'Example question', footer: 'RTI · Grievances · Public accountability' },
  'dyslexia-practice-planner': { style: 'prompt', heading: 'Small steps. Steady practice.', text: 'Create a short reading practice plan for today.', label: 'Example question', footer: 'Voice-first support · Learners aged 13+' },
  'careforstrays-abc-guide': { style: 'prompt', heading: 'Care starts with clarity.', text: 'Explain the Animal Birth Control process.', label: 'Example question', footer: 'A practical guide for community animal care' },
  'gita-tutor': { style: 'prompt', heading: 'A moment for reflection.', text: 'What does the Gita teach about doing our duty?', label: 'Example question', footer: 'Read. Ask. Reflect.' },
  'community-animal-records': { image: './assets/previews/community-animal-records.jpg', alt: 'VaccSafe concept showing the community map and animal care dashboard', heading: 'Every animal. A living record.', label: 'Prototype preview', footer: 'VaccSafe · Community Animal Network' },
  saarthi: { image: './assets/previews/saarthi.jpg', alt: 'Saarthi live mission demonstration showing mission intake and execution policy', heading: 'Give the work a review path.', label: 'Demo preview', footer: 'Research → Review → Revise → Report' },
  'time-travel': { image: './assets/previews/time-travel.jpg', alt: 'Time Travel prototype introduction with its premortem intelligence workflow', heading: 'Revisit a decision before it happens.', label: 'Prototype preview', footer: 'Plan · Personas · Timelines · Report' },
  atlas: { heading: 'Before an agent acts.', label: 'Reference project', text: 'Agent → Trust boundary → Action', footer: 'Allow · Quarantine · Block' },
  'proving-ground': { heading: 'Rehearse before production.', label: 'Concept', text: 'Propose → Rehearse → Review', footer: 'Personal, vendor-neutral framework' },
  'save-tokens-save-water': { heading: 'Less repetition. Less waste.', label: 'Skill preview', text: 'Clarify the ask. Trim the context. Reuse what matters.', footer: 'Save Tokens, Save Water' },
  'chris-ai-productivity-pack': { heading: 'Better questions. Clearer work.', label: 'Skill collection', text: 'Clarify · Challenge · Write · Hand over', footer: '10 skills for everyday AI work' },
  'agent-safety-self-check': { heading: 'Pause. Check. Then act.', label: 'Coming soon', text: 'Permissions · Human review · Action record', footer: 'Agent Safety Self-Check' },
  'ai-organization': { image: './assets/previews/ai-organization.jpg', alt: 'Chris AI Labs org chart showing digital employees grouped into departments', heading: 'Give each agent a role.', label: 'My organisation', footer: 'Teams · Departments · Human responsibility' },
  'b2a-agent-to-cash': { image: './assets/previews/b2a-agent-to-cash.png', alt: 'B2A Agent-to-Cash prototype showing a fictional agent purchase and its charging record', heading: 'When the buyer is an agent.', label: 'Prototype preview', footer: 'Identity · Permissions · Charging · Settlement' },
  'agent-passport-and-visa': { image: './assets/previews/agent-passport.png', alt: 'Agent passport and department visa illustration from my blog banner', heading: 'My agents get a passport and a visa.', label: 'Article', footer: 'Chrisaman Sood · Essays & ideas' },
  'human-ai-collaboration': { image: './assets/previews/human-ai-collaboration.png', alt: 'Human and AI collaboration illustration asking who judges the work', heading: 'Human + AI is the future.', label: 'Article', footer: 'Chrisaman Sood · Essays & ideas' },
  'ai-agents-org-chart': { image: './assets/previews/digital-employees.png', alt: 'My digital employees and their organisation chart', heading: 'Do AI agents belong in the org chart?', label: 'Article', footer: 'Chrisaman Sood · Essays & ideas' },
};

export function getResourceType(project) {
  if (project.type === 'agent') return 'agent';
  if (project.category === 'Writing') return 'writing';
  if (project.type === 'plugin' || ['time-travel', 'saarthi'].includes(project.id)) return 'plugin';
  if (['save-tokens-save-water', 'chris-ai-productivity-pack'].includes(project.id)) return 'skill';
  return 'project';
}

export function getPresentation(project) {
  const resource = getResourceType(project);
  return {
    resource,
    label: resourceTypes[resource],
    preview: previews[project.id] ?? {
      style: 'editorial',
      heading: project.title,
      label: project.type === 'framework' ? 'Whitepaper' : 'Article',
      footer: project.type === 'external-publication' ? project.subtitle.split(' · ')[0] : 'Chrisaman Sood · Essays & ideas',
    },
  };
}

export function escapeHtml(value = '') {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

// Shared markup keeps the static page and filtered cards identical.
export function renderPreview(project) {
  const { preview } = getPresentation(project);
  const text = preview.text ? `<p class="preview-text">${escapeHtml(preview.text)}</p>` : '';
  const image = preview.image ? `<img class="preview-image" src="${escapeHtml(preview.image)}" alt="${escapeHtml(preview.alt)}" width="1280" height="720" loading="lazy" decoding="async">` : '';
  return `<div class="card-preview preview-${preview.style ?? 'title'}${preview.image ? ' has-image' : ''}${preview.heading.length > 65 ? ' preview-long' : ''}">
    <div class="preview-cover"${preview.image ? ' aria-hidden="true"' : ''}>
      <span class="preview-label">${escapeHtml(preview.label)}</span>
      <p class="preview-heading">${escapeHtml(preview.heading)}</p>${text}
      <span class="preview-footer">${escapeHtml(preview.footer)}</span>
    </div>${image}${preview.image ? `<span class="preview-caption">${escapeHtml(preview.label)}</span>` : ''}
  </div>`;
}

export function initialisePreviewFallbacks(mount) {
  for (const image of mount.querySelectorAll('.preview-image')) {
    const fallback = () => {
      image.parentElement.classList.add('image-unavailable');
      image.parentElement.querySelector('.preview-cover').removeAttribute('aria-hidden');
      image.hidden = true;
    };
    image.addEventListener('error', fallback, { once: true });
    if (image.complete && image.naturalWidth === 0) fallback();
  }
}
