import { buildAutoLayout, BREAKPOINT_COLS } from '../constants/GridConfig';

// ------------------------------------------------------------------
// PRESET 1: Executive Summary Layout (Balanced High-Level Overview)
// ------------------------------------------------------------------
export const EXECUTIVE_LAYOUT = [
  {
    id: 'widget-exec-1',
    type: 'stats',
    title: 'Key Metrics',
    color: 'teal',
    data: {
      metrics: [
        { label: 'Total Revenue', value: '$124.5K' },
        { label: 'Active Users', value: '8,420' },
        { label: 'Conversion', value: '3.8%' },
      ],
    },
  },
  {
    id: 'widget-exec-2',
    type: 'chart',
    title: 'Revenue vs Forecast',
    color: 'indigo',
    data: { values: [45, 60, 55, 80, 70, 95] },
  },
  {
    id: 'widget-exec-3',
    type: 'progress',
    title: 'Q3 Goal Target',
    color: 'emerald',
    data: { percent: 78, label: 'Sales Target' },
  },
  {
    id: 'widget-exec-4',
    type: 'table',
    title: 'Recent Executive Deals',
    color: 'sky',
    data: {
      columns: ['Client', 'Value', 'Stage'],
      rows: [
        ['Acme Corp', '$45,000', '✅ Closed'],
        ['Globex Ltd', '$28,000', '🤝 Negotiation'],
        ['Soylent Co', '$12,500', '📩 Proposal Sent'],
      ],
    },
  },
];

// ------------------------------------------------------------------
// PRESET 2: E-Commerce & Retail Sales Layout
// ------------------------------------------------------------------
export const ECOMMERCE_LAYOUT = [
  {
    id: 'widget-ecom-1',
    type: 'kpi',
    title: 'Monthly GMV',
    color: 'rose',
    data: { value: '$342.8K', label: 'Gross Merchandise Value' },
  },
  {
    id: 'widget-ecom-2',
    type: 'chart',
    title: 'Daily Order Volume',
    color: 'indigo',
    data: { values: [120, 190, 300, 250, 420, 380, 510] },
  },
  {
    id: 'widget-ecom-3',
    type: 'table',
    title: 'Recent Orders',
    color: 'amber',
    data: {
      columns: ['Order ID', 'Customer', 'Status'],
      rows: [
        ['#ORD-8921', 'Sarah Jenkins', '✅ Delivered'],
        ['#ORD-8922', 'Michael Scott', '🚚 Shipping'],
        ['#ORD-8923', 'Dwight Schrute', '⏳ Processing'],
        ['#ORD-8924', 'Jim Halpert', '✅ Delivered'],
      ],
    },
  },
  {
    id: 'widget-ecom-4',
    type: 'list',
    title: 'Top Selling Products',
    color: 'violet',
    data: {
      items: [
        'Wireless Noise-Canceling Headphones',
        'Ergonomic Mechanical Keyboard',
        'Ultra-Wide 4K Monitor',
      ],
    },
  },
];

// ------------------------------------------------------------------
// PRESET 3: SaaS & Product Analytics Layout
// ------------------------------------------------------------------
export const SAAS_ANALYTICS_LAYOUT = [
  {
    id: 'widget-saas-1',
    type: 'stats',
    title: 'SaaS Health KPIs',
    color: 'sky',
    data: {
      metrics: [
        { label: 'ARR', value: '$1.2M' },
        { label: 'Net Churn', value: '1.2%' },
        { label: 'ARPU', value: '$89' },
      ],
    },
  },
  {
    id: 'widget-saas-2',
    type: 'chart',
    title: 'Weekly Active Users (WAU)',
    color: 'teal',
    data: { values: [3100, 3400, 3200, 4100, 4500, 4800] },
  },
  {
    id: 'widget-saas-3',
    type: 'progress',
    title: 'Server Capacity',
    color: 'amber',
    data: { percent: 64, label: 'AWS Load' },
  },
  {
    id: 'widget-saas-4',
    type: 'calendar',
    title: 'Sprint Release Calendar',
    color: 'violet',
    data: { label: 'Sprint 24 - July 2026' },
  },
];

// ------------------------------------------------------------------
// Initial state set to empty so grid renders clean until prompted
// ------------------------------------------------------------------
// export const INITIAL_WIDGETS = EXECUTIVE_LAYOUT;
export const INITIAL_WIDGETS = [];

export const buildInitialLayout = () => {
  try {
    return buildAutoLayout(INITIAL_WIDGETS);
  } catch (e) {
    const fallback = {};
    Object.keys(BREAKPOINT_COLS).forEach((bp) => {
      fallback[bp] = [];
    });
    return fallback;
  }
};