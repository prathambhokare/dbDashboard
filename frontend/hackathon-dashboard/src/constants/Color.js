
export const COLOR_PALETTE = [
  { name: 'indigo', accent: '#667eea', soft: '#eef0ff' },
  { name: 'teal', accent: '#0d9488', soft: '#e6fbf8' },
  { name: 'rose', accent: '#e11d48', soft: '#ffe9ee' },
  { name: 'amber', accent: '#d97706', soft: '#fff4e0' },
  { name: 'emerald', accent: '#059669', soft: '#e5faf1' },
  { name: 'sky', accent: '#0284c7', soft: '#e6f6ff' },
  { name: 'violet', accent: '#7c3aed', soft: '#f2ebff' },
];
 
export const getColor = (name) =>
  COLOR_PALETTE.find((c) => c.name === name) || COLOR_PALETTE[0];