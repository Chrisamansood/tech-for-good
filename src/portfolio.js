// Curated homepage selections reference the same records as the full directory.
export const featuredProjectIds = [
  'indian-ai-lawyer',
  'community-animal-records',
  'ai-organization',
  'atlas',
  'b2a-agent-to-cash',
  'time-travel',
];

export const featuredCategories = ['All', 'Civic Help', 'Animals', 'Responsible AI', 'Telecom AI', 'Open Tools'];
export const featuredWritingIds = ['agent-passport-and-visa', 'human-ai-collaboration', 'ai-agents-org-chart'];

export const videos = [
  {
    id: '-8-uMszK1ys',
    duration: '0:56',
    title: 'Why I cloned my voice',
    subtitle: 'AI agents, MCP & A2A',
    description: 'A short introduction to my AI explainer series.',
  },
  {
    id: '4N9l8-YGtxA',
    duration: '7:23',
    title: 'Building AI-powered organizations',
    subtitle: 'People, agents and the way we work',
    description: 'My perspective on bringing AI into an organisation.',
  },
  {
    id: 'oWvCEKGyQiE',
    duration: '6:50',
    title: 'AI agents in telecom',
    subtitle: 'From customer care to network operations',
    description: 'Exploring where agents fit across telecom.',
  },
];

export function resolveSelection(ids, items) {
  return ids.map((id) => {
    const item = items.find((candidate) => candidate.id === id);
    if (!item) throw new Error(`Unknown portfolio selection: ${id}`);
    return item;
  });
}
