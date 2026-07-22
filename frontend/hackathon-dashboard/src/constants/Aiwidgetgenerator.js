import { COLOR_PALETTE } from '../constants/Color';

const TYPE_KEYWORDS = [
  { type: 'chart', keywords: ['chart', 'graph', 'trend', 'over time', 'analytics', 'sales'] },
  { type: 'table', keywords: ['table', 'orders', 'records', 'transactions', 'rows', 'invoice'] },
  { type: 'list', keywords: ['list', 'tasks', 'todo', 'to-do', 'checklist', 'shopping'] },
  { type: 'calendar', keywords: ['calendar', 'schedule', 'events', 'upcoming', 'date'] },
  { type: 'progress', keywords: ['progress', 'goal', 'completion', 'percent'] },
  { type: 'kpi', keywords: ['kpi', 'big number', 'single metric', 'headline number', 'total count'] },
  { type: 'text', keywords: ['note', 'text', 'description', 'summary', 'reminder', 'memo'] },
];

const detectWidgetType = (promptLower) => {
  for (const { type, keywords } of TYPE_KEYWORDS) {
    if (keywords.some((k) => promptLower.includes(k))) return type;
  }
  return 'stats';
};

const toTitleCase = (str) =>
  str.trim().replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase());

const hashString = (str) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
};

const pickColorForPrompt = (promptLower) =>
  COLOR_PALETTE[hashString(promptLower) % COLOR_PALETTE.length].name;

export const buildDataForType = (type, prompt) => {
  switch (type) {
    case 'chart':
      return { values: Array.from({ length: 6 }, () => 20 + Math.floor(Math.random() * 80)) };
    case 'stats':
      return {
        metrics: [
          { label: 'Value', value: String(100 + Math.floor(Math.random() * 900)) },
          { label: 'Change', value: `${Math.random() > 0.5 ? '+' : '-'}${Math.floor(Math.random() * 20)}%` },
        ],
      };
    case 'table':
      return { columns: ['Item', 'Status'], rows: [['Item 1', 'Active'], ['Item 2', 'Pending'], ['Item 3', 'Done']] };
    case 'calendar':
      return { label: 'July 2026' };
    case 'list':
      return { items: ['First item', 'Second item', 'Third item'] };
    case 'progress':
      return { percent: 20 + Math.floor(Math.random() * 70), label: 'Progress' };
    case 'kpi':
      return { value: (1000 + Math.floor(Math.random() * 9000)).toLocaleString(), label: 'Total' };
    case 'text':
      return { content: prompt.charAt(0).toUpperCase() + prompt.slice(1) };
    default:
      return {};
  }
};

const inferWidgetFromPrompt = (prompt) => {
  const lower = prompt.toLowerCase();
  const type = detectWidgetType(lower);
  return {
    type,
    title: toTitleCase(prompt).slice(0, 40),
    color: pickColorForPrompt(lower),
    data: buildDataForType(type, prompt),
  };
};

// Swap the body of this function for a real API call later —
// the rest of the app only depends on this promise's resolved shape.
export const generateWidgetFromPrompt = (prompt) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(inferWidgetFromPrompt(prompt)), 700);
  });