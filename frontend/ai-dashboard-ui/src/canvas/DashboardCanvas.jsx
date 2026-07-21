import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Button,
  ButtonGroup,
  FormControlLabel,
  Switch,
  IconButton,
  Tooltip,
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ResponsiveGrid from './ResponsiveGrid';
import WidgetWrapper from '../Widgets/WidgetWrapper';

// Default layout for each breakpoint
const generateLayouts = (items) => {
  const layout = items.map(item => ({
    i: item.id,
    x: item.x || 0,
    y: item.y || 0,
    w: item.w || 4,
    h: item.h || 3,
    minW: 2,
    minH: 2,
    maxW: 12,
    maxH: 8,
    isStatic: item.isStatic || false,
  }));
  return { lg: layout, md: layout, sm: layout, xs: layout, xxs: layout };
};

const DashboardCanvas = ({ items, onItemsChange, onRemoveWidget }) => {
  const [layouts, setLayouts] = useState(() => generateLayouts(items));
  const [locked, setLocked] = useState(false);
  const [currentBreakpoint, setCurrentBreakpoint] = useState('lg');

  // Update layouts when items change
  useEffect(() => {
    setLayouts(generateLayouts(items));
  }, [items]);

  const handleLayoutChange = (layout, allLayouts) => {
    // allLayouts contains layouts for all breakpoints
    const updatedItems = items.map(item => {
      const found = layout.find(l => l.i === item.id);
      return found
        ? { ...item, x: found.x, y: found.y, w: found.w, h: found.h }
        : item;
    });
    onItemsChange(updatedItems);
    setLayouts(allLayouts);
  };

  const handleLockToggle = () => {
    setLocked(!locked);
  };

  // Toggle static state of a single widget
  const toggleWidgetLock = (id) => {
    const updated = items.map(item =>
      item.id === id ? { ...item, isStatic: !item.isStatic } : item
    );
    onItemsChange(updated);
  };

  // Remove a widget
  const handleRemove = (id) => {
    if (onRemoveWidget) onRemoveWidget(id);
  };

  // Get layout for current breakpoint (or default lg)
  const currentLayout = layouts[currentBreakpoint] || layouts.lg || [];

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Toolbar */}
      <Box sx={{ p: 1, display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
        <ButtonGroup size="small" variant="outlined">
          <Button onClick={() => setCurrentBreakpoint('lg')} variant={currentBreakpoint === 'lg' ? 'contained' : 'outlined'}>
            Desktop
          </Button>
          <Button onClick={() => setCurrentBreakpoint('sm')} variant={currentBreakpoint === 'sm' ? 'contained' : 'outlined'}>
            Tablet
          </Button>
          <Button onClick={() => setCurrentBreakpoint('xs')} variant={currentBreakpoint === 'xs' ? 'contained' : 'outlined'}>
            Mobile
          </Button>
        </ButtonGroup>

        <FormControlLabel
          control={<Switch checked={locked} onChange={handleLockToggle} />}
          label={locked ? 'Layout Locked' : 'Layout Unlocked'}
        />

        <Tooltip title="Add sample widget">
          <IconButton
            size="small"
            onClick={() => {
              // This would call a parent function to add a widget
              // For now, we'll just log
              console.log('Add widget triggered');
            }}
          >
            <AddIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Grid Container */}
      <Box sx={{ flex: 1, overflow: 'auto', p: 1 }}>
        <ResponsiveGrid
          layouts={layouts}
          onLayoutChange={handleLayoutChange}
          isDraggable={!locked}
          isResizable={!locked}
          draggableHandle=".drag-handle"
          // If you want all widgets static, use this:
          // isDraggable={false}
          // isResizable={false}
        >
          {items.map(item => {
            const layoutItem = currentLayout.find(l => l.i === item.id);
            // Pass isStatic from item if exists
            return (
              <div key={item.id} data-grid={{ ...layoutItem, isStatic: item.isStatic || false }}>
                <WidgetWrapper
                  widget={item}
                  onRemove={() => handleRemove(item.id)}
                  onLockToggle={() => toggleWidgetLock(item.id)}
                  isLocked={item.isStatic}
                />
              </div>
            );
          })}
        </ResponsiveGrid>
      </Box>
    </Box>
  );
};

export default DashboardCanvas;