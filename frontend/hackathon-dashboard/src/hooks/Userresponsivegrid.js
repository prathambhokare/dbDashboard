import { useState, useEffect } from 'react';
 
const getBreakpointForWidth = (width) => {
  if (width >= 1200) return 'lg';
  if (width >= 996) return 'md';
  if (width >= 768) return 'sm';
  if (width >= 480) return 'xs';
  return 'xxs';
};
 
/**
 * Tracks window width and derives the current react-grid-layout breakpoint,
 * plus the pixel width available to the grid once fixed-width panels are subtracted.
 */
export const useResponsiveGrid = ({ sidebarCollapsed, chatPanelWidth = 320 }) => {
  const [width, setWidth] = useState(window.innerWidth);
 
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
 
  const currentBreakpoint = getBreakpointForWidth(width);
  const sidebarWidth = sidebarCollapsed ? 60 : 260;
  const gridWidth = Math.max(width - sidebarWidth - chatPanelWidth - 40, 300);
 
  return { width, currentBreakpoint, gridWidth };
};
 