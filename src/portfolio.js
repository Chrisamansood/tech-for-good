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

  {
    id: '9k5RThjNWNQ',
    duration: '1:29',
    title: 'Voice Agent AI for Telecom',
    subtitle: 'Conversational automation',
    description: 'Chrisaman Sood explores voice agents for telecom.',
  },
  {
    id: 'Nd1C1QIAKT4',
    duration: '0:34',
    title: 'Chrisaman Sood Breaks Down Agentic AI for Telecom',
    subtitle: 'Agentic AI in telecom',
    description: 'A short explanation of agentic AI for the telecom world.',
  },
  {
    id: 'iFR6qH2zoZ0',
    title: 'What Happens When You Add Agentic AI to BSS?',
    subtitle: 'AI and business support systems',
    description: 'Chrisaman Sood discusses adding agentic AI to BSS.',
  },
];

export function resolveSelection(ids, items) {
  return ids.map((id) => {
    const item = items.find((candidate) => candidate.id === id);
    if (!item) throw new Error(`Unknown portfolio selection: ${id}`);
    return item;
  });
}
