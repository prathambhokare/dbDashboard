import React, { useState } from 'react';
import { GridLayout, Responsive as ResponsiveGridLayout } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import './App.css';

const buildAutoLayout = (widgets) => {
  const makeLayout = (columns) => {
    const width = Math.min(3, columns);
    return widgets.map((widget, index) => ({
      i: widget.id,
      x: (index * width) % columns,
      y: Math.floor((index * width) / columns),
      w: width,
      h: 3,
    }));
  };

  return {
    lg: makeLayout(12),
    md: makeLayout(10),
    sm: makeLayout(6),
    xs: makeLayout(4),
    xxs: makeLayout(2),
  };
};

// Sample widgets data
const INITIAL_WIDGETS = [
  { id: 'widget-1', type: 'chart', title: 'Sales Chart' },
  { id: 'widget-2', type: 'stats', title: 'Key Metrics' },
  { id: 'widget-3', type: 'table', title: 'Recent Orders' },
  { id: 'widget-4', type: 'calendar', title: 'Calendar' },
];

const INITIAL_LAYOUT = {
  lg: [
    { i: 'widget-1', x: 0, y: 0, w: 6, h: 5 },
    { i: 'widget-2', x: 6, y: 0, w: 6, h: 5 },
    { i: 'widget-3', x: 0, y: 5, w: 12, h: 5 },
    { i: 'widget-4', x: 0, y: 10, w: 12, h: 5 },
  ],
  md: [
    { i: 'widget-1', x: 0, y: 0, w: 5, h: 5 },
    { i: 'widget-2', x: 5, y: 0, w: 5, h: 5 },
    { i: 'widget-3', x: 0, y: 5, w: 10, h: 5 },
    { i: 'widget-4', x: 0, y: 10, w: 10, h: 5 },
  ],
  sm: [
    { i: 'widget-1', x: 0, y: 0, w: 6, h: 5 },
    { i: 'widget-2', x: 0, y: 5, w: 6, h: 5 },
    { i: 'widget-3', x: 0, y: 10, w: 6, h: 5 },
    { i: 'widget-4', x: 0, y: 15, w: 6, h: 5 },
  ],
  xs: [
    { i: 'widget-1', x: 0, y: 0, w: 4, h: 5 },
    { i: 'widget-2', x: 0, y: 5, w: 4, h: 5 },
    { i: 'widget-3', x: 0, y: 10, w: 4, h: 5 },
    { i: 'widget-4', x: 0, y: 15, w: 4, h: 5 },
  ],
  xxs: [
    { i: 'widget-1', x: 0, y: 0, w: 2, h: 5 },
    { i: 'widget-2', x: 0, y: 5, w: 2, h: 5 },
    { i: 'widget-3', x: 0, y: 10, w: 2, h: 5 },
    { i: 'widget-4', x: 0, y: 15, w: 2, h: 5 },
  ]
};

// Widget content components
const WidgetContent = ({ type }) => {
  switch (type) {
    case 'chart':
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <div style={{ 
            height: '100px', 
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '18px'
          }}>
            📊 Chart Placeholder
          </div>
        </div>
      );
    case 'stats':
      return (
        <div style={{ padding: '20px', display: 'flex', gap: '20px', justifyContent: 'space-around' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>1,234</div>
            <div style={{ fontSize: '12px', color: '#666' }}>Total Users</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#764ba2' }}>$56K</div>
            <div style={{ fontSize: '12px', color: '#666' }}>Revenue</div>
          </div>
        </div>
      );
    case 'table':
      return (
        <div style={{ padding: '10px' }}>
          <table style={{ width: '100%', fontSize: '12px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #eee' }}>
                <th style={{ textAlign: 'left', padding: '5px' }}>Order</th>
                <th style={{ textAlign: 'left', padding: '5px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ padding: '5px' }}>#001</td><td style={{ padding: '5px' }}>✅ Delivered</td></tr>
              <tr><td style={{ padding: '5px' }}>#002</td><td style={{ padding: '5px' }}>🚚 Shipping</td></tr>
            </tbody>
          </table>
        </div>
      );
    case 'calendar':
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px' }}>📅</div>
          <div style={{ marginTop: '10px', color: '#666' }}>July 2026</div>
        </div>
      );
    default:
      return <div>Widget Content</div>;
  }
};

const Widget = ({ id, title, type, isLocked, onRemove, onEditTitle }) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);

  const handleSaveTitle = () => {
    onEditTitle(id, editedTitle);
    setIsEditingTitle(false);
  };

  return (
    <div className="widget-container">
      <div className={`widget-header ${isLocked ? 'locked' : ''}`}>
        {isEditingTitle ? (
          <input
            type="text"
            className="widget-title-input"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onBlur={handleSaveTitle}
            onKeyPress={(e) => e.key === 'Enter' && handleSaveTitle()}
            autoFocus
          />
        ) : (
          <span className="widget-title" onDoubleClick={() => !isLocked && setIsEditingTitle(true)}>
            {title}
          </span>
        )}
        {!isLocked && (
          <button className="remove-btn" onClick={() => onRemove(id)}>×</button>
        )}
      </div>
      <div className="widget-content">
        <WidgetContent type={type} />
      </div>
    </div>
  );
};

function App() {
  const [widgets, setWidgets] = useState(INITIAL_WIDGETS);
  const [layouts, setLayouts] = useState(INITIAL_LAYOUT);
  const [isLocked, setIsLocked] = useState(false);
  const [savedLayouts, setSavedLayouts] = useState({});
  const [layoutName, setLayoutName] = useState('');
  const [selectedLayout, setSelectedLayout] = useState('');
  const [autoLayoutMode, setAutoLayoutMode] = useState(false);
  const [width, setWidth] = useState(window.innerWidth);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Handle window resize
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine current layout and columns based on width
  const getCurrentBreakpoint = () => {
    if (width >= 1200) return 'lg';
    if (width >= 996) return 'md';
    if (width >= 768) return 'sm';
    if (width >= 480) return 'xs';
    return 'xxs';
  };

  const breakpointConfig = {
    lg: { cols: 12, width: 1200 },
    md: { cols: 10, width: 996 },
    sm: { cols: 6, width: 768 },
    xs: { cols: 4, width: 480 },
    xxs: { cols: 2, width: 300 }
  };

  const currentBreakpoint = getCurrentBreakpoint();
  const { cols } = breakpointConfig[currentBreakpoint];
  const currentLayout = layouts[currentBreakpoint] || layouts.lg;

  // Toggle lock/unlock
  const toggleLock = () => {
    setIsLocked(!isLocked);
  };

  const applyAutoLayout = () => {
    setLayouts(buildAutoLayout(widgets));
    setAutoLayoutMode(true);
  };

  const toggleAutoLayout = () => {
    if (autoLayoutMode) {
      setAutoLayoutMode(false);
      setLayouts(INITIAL_LAYOUT);
      return;
    }

    applyAutoLayout();
  };

  // Handle layout changes
  const onLayoutChange = (currentLayout) => {
    if (!isLocked) {
      const newLayouts = { ...layouts };
      newLayouts[currentBreakpoint] = currentLayout;
      setLayouts(newLayouts);
    }
  };

  // Edit widget title
  const editWidgetTitle = (widgetId, newTitle) => {
    const updatedWidgets = widgets.map(w =>
      w.id === widgetId ? { ...w, title: newTitle } : w
    );
    setWidgets(updatedWidgets);
  };

  // Remove widget
  const removeWidget = (widgetId) => {
    if (isLocked) return;
    const nextWidgets = widgets.filter(w => w.id !== widgetId);
    setWidgets(nextWidgets);

    if (autoLayoutMode) {
      setLayouts(buildAutoLayout(nextWidgets));
    } else {
      const newLayouts = {};
      Object.keys(layouts).forEach(breakpoint => {
        newLayouts[breakpoint] = layouts[breakpoint].filter(item => item.i !== widgetId);
      });
      setLayouts(newLayouts);
    }
  };

  // Add new widget
  const addWidget = () => {
    if (isLocked) return;
    const newId = `widget-${Date.now()}`;
    const newWidget = {
      id: newId,
      type: 'stats',
      title: `New Widget ${widgets.length + 1}`
    };

    const nextWidgets = [...widgets, newWidget];
    setWidgets(nextWidgets);

    if (autoLayoutMode) {
      setLayouts(buildAutoLayout(nextWidgets));
    } else {
      const newLayouts = { ...layouts };
      newLayouts.lg = [...layouts.lg, { i: newId, x: 0, y: 0, w: 6, h: 5 }];
      newLayouts.md = [...layouts.md, { i: newId, x: 0, y: 0, w: 5, h: 5 }];
      newLayouts.sm = [...layouts.sm, { i: newId, x: 0, y: 0, w: 6, h: 5 }];
      newLayouts.xs = [...layouts.xs, { i: newId, x: 0, y: 0, w: 4, h: 5 }];
      newLayouts.xxs = [...layouts.xxs, { i: newId, x: 0, y: 0, w: 2, h: 5 }];
      setLayouts(newLayouts);
    }
  };

  // Save current layout
  const saveLayout = () => {
    if (!layoutName.trim()) {
      alert('Please enter a layout name');
      return;
    }
    setSavedLayouts({
      ...savedLayouts,
      [layoutName]: {
        layouts: JSON.parse(JSON.stringify(layouts)),
        widgets: JSON.parse(JSON.stringify(widgets))
      }
    });
    setSelectedLayout(layoutName);
    setLayoutName('');
  };

  // Load saved layout
  const loadLayout = (name) => {
    if (savedLayouts[name]) {
      setLayouts(JSON.parse(JSON.stringify(savedLayouts[name].layouts)));
      setWidgets(JSON.parse(JSON.stringify(savedLayouts[name].widgets)));
      setSelectedLayout(name);
    }
  };

  // Delete saved layout
  const deleteLayout = (name) => {
    const updatedLayouts = { ...savedLayouts };
    delete updatedLayouts[name];
    setSavedLayouts(updatedLayouts);
    if (selectedLayout === name) setSelectedLayout('');
  };

  // Reset to default
  const resetLayout = () => {
    setLayouts(INITIAL_LAYOUT);
    setWidgets(INITIAL_WIDGETS);
    setSelectedLayout('');
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button className="sidebar-close" onClick={() => setSidebarOpen(false)}>×</button>
        
        <div className="sidebar-section">
          <h3>Save Layout</h3>
          <div className="sidebar-input-group">
            <input
              type="text"
              placeholder="Layout name..."
              value={layoutName}
              onChange={(e) => setLayoutName(e.target.value)}
              className="sidebar-input"
            />
            <button className="btn btn-success btn-sm" onClick={saveLayout}>Save</button>
          </div>
        </div>

        <div className="sidebar-section">
          <h3>Saved Layouts</h3>
          {Object.keys(savedLayouts).length === 0 ? (
            <p className="sidebar-empty">No saved layouts</p>
          ) : (
            <div className="layout-list">
              {Object.keys(savedLayouts).map(name => (
                <div key={name} className={`layout-item ${selectedLayout === name ? 'active' : ''}`}>
                  <button
                    className="layout-name"
                    onClick={() => loadLayout(name)}
                  >
                    {name}
                  </button>
                  <button
                    className="layout-delete"
                    onClick={() => deleteLayout(name)}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sidebar-section">
          <h3>Widgets</h3>
          <div className="widget-list">
            {widgets.map(widget => (
              <div key={widget.id} className="widget-item">
                <span className="widget-name">{widget.title}</span>
                <span className="widget-type">{widget.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}
      {/* Header / Toolbar */}
      <div className="toolbar">
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>☰ Layouts</button>
        <h1 className="app-title">📊 Hackathon Dashboard</h1>
        
        <div className="toolbar-section">
          <button 
            className={`btn ${isLocked ? 'btn-locked' : 'btn-unlocked'}`}
            onClick={toggleLock}
          >
            {isLocked ? '🔒 Locked' : '🔓 Unlocked'}
          </button>
          
          <button 
            className={`btn ${autoLayoutMode ? 'btn-primary' : 'btn-secondary'}`}
            onClick={toggleAutoLayout}
          >
            ✨ {autoLayoutMode ? 'Auto Layout On' : 'Auto Layout Off'}
          </button>

          <button 
            className="btn btn-primary"
            onClick={addWidget}
            disabled={isLocked}
          >
            ➕ Add Widget
          </button>
        </div>

        <div className="toolbar-section">
          <button className="btn btn-danger" onClick={resetLayout}>
            🔄 Reset
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid-container">
        <GridLayout
          className="layout"
          layout={currentLayout}
          cols={cols}
          rowHeight={60}
          width={Math.max(window.innerWidth - 40, 300)}
          isDraggable={!isLocked}
          isResizable={!isLocked}
          compactType={null}
          preventCollision={true}
          onLayoutChange={onLayoutChange}
          resizeHandles={['s', 'w', 'e', 'n', 'sw', 'nw', 'se', 'ne']}
          draggableHandle=".widget-header"
          margin={[10, 10]}
          containerPadding={[20, 20]}
        >
          {widgets.map(widget => (
            <div key={widget.id} className={`grid-item ${isLocked ? 'locked' : ''}`}>
              <Widget
                id={widget.id}
                title={widget.title}
                type={widget.type}
                isLocked={isLocked}
                onRemove={removeWidget}
                onEditTitle={editWidgetTitle}
              />
            </div>
          ))}
        </GridLayout>
      </div>
    </div>
  );
}

export default App;