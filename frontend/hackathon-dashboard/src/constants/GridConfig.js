export const BREAKPOINT_COLS = { lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 };

export const WIDGET_CONTENT_SIZE = {
  chart: { lg: { w: 6, h: 4 }, md: { w: 5, h: 4 }, sm: { w: 6, h: 4 }, xs: { w: 4, h: 4 }, xxs: { w: 2, h: 4 } },
  stats: { lg: { w: 4, h: 3 }, md: { w: 4, h: 3 }, sm: { w: 6, h: 3 }, xs: { w: 4, h: 3 }, xxs: { w: 2, h: 3 } },
  table: { lg: { w: 5, h: 4 }, md: { w: 5, h: 4 }, sm: { w: 6, h: 4 }, xs: { w: 4, h: 4 }, xxs: { w: 2, h: 4 } },
  calendar: { lg: { w: 3, h: 4 }, md: { w: 3, h: 4 }, sm: { w: 4, h: 4 }, xs: { w: 4, h: 4 }, xxs: { w: 2, h: 4 } },
  list: { lg: { w: 4, h: 4 }, md: { w: 4, h: 4 }, sm: { w: 6, h: 4 }, xs: { w: 4, h: 4 }, xxs: { w: 2, h: 4 } },
  progress: { lg: { w: 4, h: 2 }, md: { w: 4, h: 2 }, sm: { w: 6, h: 2 }, xs: { w: 4, h: 2 }, xxs: { w: 2, h: 2 } },
  kpi: { lg: { w: 3, h: 3 }, md: { w: 3, h: 3 }, sm: { w: 4, h: 3 }, xs: { w: 4, h: 3 }, xxs: { w: 2, h: 3 } },
  text: { lg: { w: 4, h: 3 }, md: { w: 4, h: 3 }, sm: { w: 6, h: 3 }, xs: { w: 4, h: 3 }, xxs: { w: 2, h: 3 } },
};

export const DEFAULT_SIZE = {
  lg: { w: 4, h: 3 }, md: { w: 4, h: 3 }, sm: { w: 6, h: 3 }, xs: { w: 4, h: 3 }, xxs: { w: 2, h: 3 },
};

export const getWidgetSize = (type, breakpoint) => {
  const sizeForType = WIDGET_CONTENT_SIZE[type];
  const size = (sizeForType && sizeForType[breakpoint]) || DEFAULT_SIZE[breakpoint];
  const columns = BREAKPOINT_COLS[breakpoint];
  return { w: Math.min(size.w, columns), h: size.h };
};

export const buildAutoLayout = (widgets) => {
  const layouts = {};
  Object.entries(BREAKPOINT_COLS).forEach(([breakpoint, columns]) => {
    let x = 0, y = 0, rowHeight = 0;
    layouts[breakpoint] = widgets.map((widget) => {
      const { w, h } = getWidgetSize(widget.type, breakpoint);
      if (x + w > columns) {
        x = 0;
        y += rowHeight;
        rowHeight = 0;
      }
      const item = { i: widget.id, x, y, w, h };
      x += w;
      rowHeight = Math.max(rowHeight, h);
      return item;
    });
  });
  return layouts;
};