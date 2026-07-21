import React, { useEffect, useRef, useState } from 'react';
import { Responsive } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

/**
 * Wrapper for React-Grid-Layout's Responsive component that measures its container width.
 * This avoids the WidthProvider import issues and is more reliable.
 */
const ResponsiveGrid = ({
  children,
  layouts,
  onLayoutChange,
  breakpoints = { lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 },
  cols = { lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 },
  rowHeight = 80,
  margin = [10, 10],
  containerPadding = [10, 10],
  draggableHandle = '.drag-handle',
  resizeHandles = ['se', 'sw', 'nw', 'ne', 's', 'w', 'e', 'n'],
  isDraggable = true,
  isResizable = true,
  ...props
}) => {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
      {width > 0 && (
        <Responsive
          layouts={layouts}
          breakpoints={breakpoints}
          cols={cols}
          rowHeight={rowHeight}
          margin={margin}
          containerPadding={containerPadding}
          onLayoutChange={onLayoutChange}
          width={width}
          draggableHandle={draggableHandle}
          resizeHandles={resizeHandles}
          isDraggable={isDraggable}
          isResizable={isResizable}
          {...props}
        >
          {children}
        </Responsive>
      )}
    </div>
  );
};

export default ResponsiveGrid;