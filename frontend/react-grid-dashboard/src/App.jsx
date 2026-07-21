import React, { useMemo, useState } from 'react';
import { Responsive as ResponsiveGridLayout } from 'react-grid-layout';
import './App.css';
import sampleData from './data/dashboard.json';

const createLayout = (widgets) => ({
  lg: widgets.map((widget, index) => ({
    i: widget.id,
    x: (index * 3) % 12,
    y: Math.floor(index / 4) * 4,
    w: widget.w || 3,
    h: widget.h || 4,
    minW: 2,
    minH: 3,
    static: !!widget.static,
    resizeHandles: ['s', 'w', 'e', 'n', 'sw', 'nw', 'se', 'ne'],
  })),
});

function App() {
  const [widgets, setWidgets] = useState(sampleData.widgets);
  const [layouts, setLayouts] = useState(createLayout(sampleData.widgets));
  const [layoutName, setLayoutName] = useState('');
  const [savedLayouts, setSavedLayouts] = useState({});
  const [autoLayout, setAutoLayout] = useState(false);

  const responsiveLayouts = useMemo(() => layouts, [layouts]);

  const onLayoutChange = (currentLayout) => {
    setLayouts({ lg: currentLayout });
  };

  const addWidget = () => {
    const nextId = `widget-${widgets.length + 1}`;
    const nextWidget = {
      id: nextId,
      title: `Widget ${widgets.length + 1}`,
      content: `Dynamic content for ${widgets.length + 1}`,
      w: 3,
      h: 4,
      static: false,
    };

    const nextWidgets = [...widgets, nextWidget];
    setWidgets(nextWidgets);
    setLayouts(createLayout(nextWidgets));
  };

  const toggleAutoLayout = () => {
    if (autoLayout) {
      setLayouts(createLayout(widgets));
      setAutoLayout(false);
      return;
    }

    setAutoLayout(true);
    setLayouts(createLayout(widgets));
  };

  const saveCurrentLayout = () => {
    if (!layoutName.trim()) return;
    setSavedLayouts((prev) => ({
      ...prev,
      [layoutName]: layouts,
    }));
    setLayoutName('');
  };

  const loadLayout = (name) => {
    if (savedLayouts[name]) {
      setLayouts(savedLayouts[name]);
    }
  };

  return (
    <div className="page">
      <header className="header">
        <h1>Responsive Grid Dashboard</h1>
        <p>Drag, resize, save, and restore responsive layouts.</p>
      </header>

      <div className="toolbar">
        <div className="controls">
          <button onClick={addWidget}>Add Widget</button>
          <button onClick={toggleAutoLayout}>
            {autoLayout ? 'Disable Auto Layout' : 'Enable Auto Layout'}
          </button>
          <div className="control-group">
            <label htmlFor="layout-name">Save layout:</label>
            <input
              id="layout-name"
              value={layoutName}
              onChange={(e) => setLayoutName(e.target.value)}
              placeholder="Layout name"
            />
            <button onClick={saveCurrentLayout}>Save</button>
          </div>
          <div className="control-group">
            <label htmlFor="load-layout">Load layout:</label>
            <select
              id="load-layout"
              onChange={(e) => loadLayout(e.target.value)}
              value=""
            >
              <option value="">Select layout</option>
              {Object.keys(savedLayouts).map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <ResponsiveGridLayout
        className="layout"
        layouts={responsiveLayouts}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={30}
        onLayoutChange={onLayoutChange}
        resizeHandles={['s', 'w', 'e', 'n', 'sw', 'nw', 'se', 'ne']}
        compactType={null}
        preventCollision={true}
      >
        {widgets.map((widget) => (
          <div key={widget.id} className="grid-item">
            <div className="widget-header">
              <h3>{widget.title}</h3>
              <span>{widget.static ? 'Static' : 'Draggable'}</span>
            </div>
            <div className="widget-content">{widget.content}</div>
          </div>
        ))}
      </ResponsiveGridLayout>
    </div>
  );
}

export default App;
