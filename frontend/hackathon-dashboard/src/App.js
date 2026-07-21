import React, { useState, useEffect, useRef } from 'react';
import GridLayout from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import './App.css';

// ------------------------------------------------------------
// Colour palette & helpers (unchanged)
// ------------------------------------------------------------
const COLOR_PALETTE = [
  { name: 'indigo', accent: '#667eea', soft: '#eef0ff' },
  { name: 'teal', accent: '#0d9488', soft: '#e6fbf8' },
  { name: 'rose', accent: '#e11d48', soft: '#ffe9ee' },
  { name: 'amber', accent: '#d97706', soft: '#fff4e0' },
  { name: 'emerald', accent: '#059669', soft: '#e5faf1' },
  { name: 'sky', accent: '#0284c7', soft: '#e6f6ff' },
  { name: 'violet', accent: '#7c3aed', soft: '#f2ebff' },
];

const getColor = (name) => COLOR_PALETTE.find(c => c.name === name) || COLOR_PALETTE[0];

const BREAKPOINT_COLS = { lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 };

const WIDGET_CONTENT_SIZE = {
  chart: { lg: { w: 6, h: 4 }, md: { w: 5, h: 4 }, sm: { w: 6, h: 4 }, xs: { w: 4, h: 4 }, xxs: { w: 2, h: 4 } },
  stats: { lg: { w: 4, h: 3 }, md: { w: 4, h: 3 }, sm: { w: 6, h: 3 }, xs: { w: 4, h: 3 }, xxs: { w: 2, h: 3 } },
  table: { lg: { w: 5, h: 4 }, md: { w: 5, h: 4 }, sm: { w: 6, h: 4 }, xs: { w: 4, h: 4 }, xxs: { w: 2, h: 4 } },
  calendar: { lg: { w: 3, h: 4 }, md: { w: 3, h: 4 }, sm: { w: 4, h: 4 }, xs: { w: 4, h: 4 }, xxs: { w: 2, h: 4 } },
  list: { lg: { w: 4, h: 4 }, md: { w: 4, h: 4 }, sm: { w: 6, h: 4 }, xs: { w: 4, h: 4 }, xxs: { w: 2, h: 4 } },
  progress: { lg: { w: 4, h: 2 }, md: { w: 4, h: 2 }, sm: { w: 6, h: 2 }, xs: { w: 4, h: 2 }, xxs: { w: 2, h: 2 } },
  kpi: { lg: { w: 3, h: 3 }, md: { w: 3, h: 3 }, sm: { w: 4, h: 3 }, xs: { w: 4, h: 3 }, xxs: { w: 2, h: 3 } },
  text: { lg: { w: 4, h: 3 }, md: { w: 4, h: 3 }, sm: { w: 6, h: 3 }, xs: { w: 4, h: 3 }, xxs: { w: 2, h: 3 } },
};

const DEFAULT_SIZE = { lg: { w: 4, h: 3 }, md: { w: 4, h: 3 }, sm: { w: 6, h: 3 }, xs: { w: 4, h: 3 }, xxs: { w: 2, h: 3 } };

const getWidgetSize = (type, breakpoint) => {
  const sizeForType = WIDGET_CONTENT_SIZE[type];
  const size = (sizeForType && sizeForType[breakpoint]) || DEFAULT_SIZE[breakpoint];
  const columns = BREAKPOINT_COLS[breakpoint];
  return { w: Math.min(size.w, columns), h: size.h };
};

const buildAutoLayout = (widgets) => {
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

// ------------------------------------------------------------
// AI generation (local heuristic)
// ------------------------------------------------------------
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
    if (keywords.some(k => promptLower.includes(k))) return type;
  }
  return 'stats';
};

const toTitleCase = (str) =>
  str.trim().replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase());

const hashString = (str) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
};

const pickColorForPrompt = (promptLower) => COLOR_PALETTE[hashString(promptLower) % COLOR_PALETTE.length].name;

const buildDataForType = (type, prompt) => {
  switch (type) {
    case 'chart':
      return { values: Array.from({ length: 6 }, () => 20 + Math.floor(Math.random() * 80)) };
    case 'stats':
      return {
        metrics: [{ label: 'Value', value: String(100 + Math.floor(Math.random() * 900)) },
        { label: 'Change', value: `${Math.random() > 0.5 ? '+' : '-'}${Math.floor(Math.random() * 20)}%` }]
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

const generateWidgetFromPrompt = (prompt) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(inferWidgetFromPrompt(prompt)), 700);
  });

// ------------------------------------------------------------
// Initial widgets & layout
// ------------------------------------------------------------
const INITIAL_WIDGETS = [
  { id: 'widget-1', type: 'chart', title: 'Sales Chart', color: 'indigo', data: { values: [45, 60, 55, 80, 70, 95] } },
  { id: 'widget-2', type: 'stats', title: 'Key Metrics', color: 'teal', data: { metrics: [{ label: 'Total Users', value: '1,234' }, { label: 'Revenue', value: '$56K' }] } },
  { id: 'widget-3', type: 'table', title: 'Recent Orders', color: 'amber', data: { columns: ['Order', 'Status'], rows: [['#001', '✅ Delivered'], ['#002', '🚚 Shipping']] } },
  { id: 'widget-4', type: 'calendar', title: 'Calendar', color: 'violet', data: { label: 'July 2026' } },
];

let INITIAL_LAYOUT;
try {
  INITIAL_LAYOUT = buildAutoLayout(INITIAL_WIDGETS);
} catch (e) {
  INITIAL_LAYOUT = {};
  Object.keys(BREAKPOINT_COLS).forEach(bp => { INITIAL_LAYOUT[bp] = []; });
}

// ------------------------------------------------------------
// Widget components (unchanged)
// ------------------------------------------------------------
const WidgetContent = ({ type, data = {}, color }) => {
  switch (type) {
    case 'chart': {
      const values = data.values && data.values.length ? data.values : [40, 65, 50, 80, 60, 90];
      const max = Math.max(...values, 1);
      return (
        <div className="widget-pad chart-widget">
          <div className="chart-bars">
            {values.map((v, i) => (
              <div key={i} className="chart-bar" style={{ height: `${(v / max) * 100}%`, background: color.accent }} />
            ))}
          </div>
        </div>
      );
    }
    case 'stats': {
      const metrics = data.metrics && data.metrics.length
        ? data.metrics
        : [{ label: 'Total Users', value: '1,234' }, { label: 'Revenue', value: '$56K' }];
      return (
        <div className="widget-pad stats-widget">
          {metrics.map((m, i) => (
            <div className="stat-block" key={i}>
              <div className="stat-value" style={{ color: color.accent }}>{m.value}</div>
              <div className="stat-label">{m.label}</div>
            </div>
          ))}
        </div>
      );
    }
    case 'table': {
      const columns = data.columns && data.columns.length ? data.columns : ['Order', 'Status'];
      const rows = data.rows && data.rows.length ? data.rows : [['#001', '✅ Delivered'], ['#002', '🚚 Shipping']];
      return (
        <div className="widget-pad table-widget">
          <table>
            <thead>
              <tr style={{ borderBottom: `2px solid ${color.accent}` }}>
                {columns.map((c, i) => <th key={i}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case 'calendar':
      return (
        <div className="widget-pad calendar-widget">
          <div className="calendar-icon">📅</div>
          <div className="calendar-label">{data.label || 'This Month'}</div>
        </div>
      );
    case 'list': {
      const items = data.items && data.items.length ? data.items : ['First item', 'Second item', 'Third item'];
      return (
        <div className="widget-pad list-widget">
          {items.map((item, i) => (
            <div className="list-row" key={i}>
              <span className="list-dot" style={{ background: color.accent }} />
              {item}
            </div>
          ))}
        </div>
      );
    }
    case 'progress': {
      const percent = Math.min(100, Math.max(0, data.percent ?? 60));
      return (
        <div className="widget-pad progress-widget">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${percent}%`, background: color.accent }} />
          </div>
          <div className="progress-label">{data.label || 'Progress'} — {percent}%</div>
        </div>
      );
    }
    case 'kpi':
      return (
        <div className="widget-pad kpi-widget">
          <div className="kpi-value" style={{ color: color.accent }}>{data.value ?? '42'}</div>
          <div className="kpi-label">{data.label || 'Total'}</div>
        </div>
      );
    case 'text':
      return (
        <div className="widget-pad text-widget">
          <p>{data.content || 'Add a short note here.'}</p>
        </div>
      );
    default:
      return (
        <div className="widget-pad generic-widget">
          {Object.keys(data).length
            ? Object.entries(data).map(([k, v]) => (
              <div key={k} className="generic-row">
                <span className="generic-key">{k}</span>
                <span className="generic-value">{typeof v === 'object' ? JSON.stringify(v) : String(v)}</span>
              </div>
            ))
            : <p>No content yet.</p>}
        </div>
      );
  }
};

const Widget = ({ id, title, type, data, color, isLocked, onRemove, onEditTitle, onEditColor }) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);

  const widgetColor = getColor(color);

  const handleSaveTitle = () => {
    onEditTitle(id, editedTitle);
    setIsEditingTitle(false);
  };

  return (
    <div className="widget-container">
      <div
        className={`widget-header ${isLocked ? 'locked' : ''}`}
        style={{ borderLeft: `4px solid ${widgetColor.accent}` }}
      >
        <div className="widget-header-main">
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
          <span className="type-badge" style={{ background: widgetColor.soft, color: widgetColor.accent }}>
            {type}
          </span>
        </div>

        {!isLocked && (
          <div className="widget-header-actions">
            <div className="color-swatches">
              {COLOR_PALETTE.map((c) => (
                <button
                  key={c.name}
                  className={`color-swatch ${c.name === color ? 'active' : ''}`}
                  style={{ background: c.accent }}
                  title={c.name}
                  onClick={() => onEditColor(id, c.name)}
                />
              ))}
            </div>
            <button className="remove-btn" onClick={() => onRemove(id)}>×</button>
          </div>
        )}
      </div>
      <div className="widget-content">
        <WidgetContent type={type} data={data} color={widgetColor} />
      </div>
    </div>
  );
};

// ------------------------------------------------------------
// Main App
// ------------------------------------------------------------
function App() {
  // Wizard steps
  const [step, setStep] = useState('welcome');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [dashboardName, setDashboardName] = useState('');
  const [nameInput, setNameInput] = useState('');

  // Dashboard state
  const [widgets, setWidgets] = useState(INITIAL_WIDGETS);
  const [layouts, setLayouts] = useState(INITIAL_LAYOUT);
  const [isLocked, setIsLocked] = useState(false);
  const [savedLayouts, setSavedLayouts] = useState({});
  const [selectedLayout, setSelectedLayout] = useState('');
  const [autoLayoutMode, setAutoLayoutMode] = useState(false);
  const [width, setWidth] = useState(window.innerWidth);

  // Chat / AI
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState({ state: 'idle', text: 'Idle' });

  // Sidebar collapse
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getCurrentBreakpoint = () => {
    if (width >= 1200) return 'lg';
    if (width >= 996) return 'md';
    if (width >= 768) return 'sm';
    if (width >= 480) return 'xs';
    return 'xxs';
  };
  const currentBreakpoint = getCurrentBreakpoint();
  const currentLayout = (layouts && layouts[currentBreakpoint]) || (layouts && layouts.lg) || [];

  // Grid width: subtract sidebar, chat panel, and padding
  const sidebarWidth = sidebarCollapsed ? 60 : 260;
  const chatPanelWidth = 320;
  const gridWidth = Math.max(width - sidebarWidth - chatPanelWidth - 40, 300);

  // ---- Wizard actions ----
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
      setStep('name');
    }
  };

  const handleNameSubmit = () => {
    if (nameInput.trim()) {
      setDashboardName(nameInput.trim());
      setStep('playground');
    } else {
      alert('Please enter a dashboard name');
    }
  };

  // ---- Dashboard actions ----
  const applyAutoLayout = () => {
    setLayouts(buildAutoLayout(widgets));
    setAutoLayoutMode(true);
  };
  const toggleAutoLayout = () => {
    if (autoLayoutMode) {
      setAutoLayoutMode(false);
      setLayouts(buildAutoLayout(widgets));
    } else {
      applyAutoLayout();
    }
  };

  const onLayoutChange = (newLayout) => {
    if (!isLocked && layouts) {
      setLayouts({ ...layouts, [currentBreakpoint]: newLayout });
    }
  };

  const editWidgetTitle = (id, newTitle) =>
    setWidgets(widgets.map(w => w.id === id ? { ...w, title: newTitle } : w));
  const editWidgetColor = (id, colorName) =>
    setWidgets(widgets.map(w => w.id === id ? { ...w, color: colorName } : w));
  const removeWidget = (id) => {
    if (isLocked) return;
    const next = widgets.filter(w => w.id !== id);
    setWidgets(next);
    if (autoLayoutMode) {
      setLayouts(buildAutoLayout(next));
    } else {
      const newLayouts = { ...layouts };
      Object.keys(layouts).forEach(bp => {
        newLayouts[bp] = layouts[bp].filter(item => item.i !== id);
      });
      setLayouts(newLayouts);
    }
  };

  const appendWidget = (newWidget, nextWidgets) => {
    setWidgets(nextWidgets);
    if (autoLayoutMode) {
      setLayouts(buildAutoLayout(nextWidgets));
    } else {
      const newLayouts = { ...layouts };
      Object.keys(BREAKPOINT_COLS).forEach(bp => {
        const { w, h } = getWidgetSize(newWidget.type, bp);
        newLayouts[bp] = [...(layouts[bp] || []), { i: newWidget.id, x: 0, y: 0, w, h }];
      });
      setLayouts(newLayouts);
    }
  };

  const addWidget = () => {
    if (isLocked) return;
    const newId = `widget-${Date.now()}`;
    const color = COLOR_PALETTE[widgets.length % COLOR_PALETTE.length].name;
    const newWidget = { id: newId, type: 'stats', title: `New Widget ${widgets.length + 1}`, color, data: buildDataForType('stats', '') };
    appendWidget(newWidget, [...widgets, newWidget]);
  };

  const handleGenerateWidget = async () => {
    if (isLocked || !aiPrompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setStatus({ state: 'loading', text: 'Generating…' });
    try {
      const config = await generateWidgetFromPrompt(aiPrompt.trim());
      const newId = `widget-${Date.now()}`;
      const newWidget = {
        id: newId,
        type: config.type,
        title: config.title || 'Untitled Widget',
        color: config.color,
        data: config.data,
      };
      appendWidget(newWidget, [...widgets, newWidget]);
      setAiPrompt('');
      setStatus({ state: 'ok', text: 'Widget added' });
    } catch (err) {
      setStatus({ state: 'err', text: 'Failed to generate' });
    } finally {
      setIsGenerating(false);
    }
  };

  // Save layout using dashboard name
  const saveLayout = () => {
    if (!dashboardName.trim()) {
      alert('Please name your dashboard first');
      return;
    }
    setSavedLayouts({
      ...savedLayouts,
      [dashboardName]: {
        layouts: JSON.parse(JSON.stringify(layouts)),
        widgets: JSON.parse(JSON.stringify(widgets))
      }
    });
    setSelectedLayout(dashboardName);
  };

  const loadLayout = (name) => {
    if (savedLayouts[name]) {
      setLayouts(JSON.parse(JSON.stringify(savedLayouts[name].layouts)));
      setWidgets(JSON.parse(JSON.stringify(savedLayouts[name].widgets)));
      setSelectedLayout(name);
    }
  };

  const deleteLayout = (name) => {
    const updated = { ...savedLayouts };
    delete updated[name];
    setSavedLayouts(updated);
    if (selectedLayout === name) setSelectedLayout('');
  };

  const resetLayout = () => {
    setLayouts(buildAutoLayout(INITIAL_WIDGETS));
    setWidgets(INITIAL_WIDGETS);
    setSelectedLayout('');
  };

  // ---- Render functions ----
  const renderWelcome = () => (
    <div className="step-container welcome-step">
      <div className="welcome-card">
        <h1><span className="brand-highlight">dbDashboard</span></h1>
        <p>Build custom dashboards with your data.</p>
        <button className="btn btn-primary btn-large" onClick={() => setStep('upload')}>
          🚀 Start Creating
        </button>
      </div>
    </div>
  );

  const renderUpload = () => (
    <div className="step-container upload-step">
      <div className="upload-card">
        <h2>📂 Upload your data</h2>
        <p>Drop a CSV or data file to start building your dashboard.</p>
        <div
          className="drop-zone"
          onClick={() => fileInputRef.current.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file) {
              setUploadedFile(file);
              setStep('name');
            }
          }}
        >
          <span>📤 Click or drag a file here</span>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            style={{ display: 'none' }}
            accept=".csv,.json,.xlsx,.xls,.txt"
          />
        </div>
        <div className="upload-hint">Supported: CSV, JSON, Excel, TXT</div>
        <button className="btn btn-secondary" onClick={() => setStep('welcome')}>← Back</button>
      </div>
    </div>
  );

  const renderName = () => (
    <div className="step-container name-step">
      <div className="name-card">
        <h2>✏️ Name your dashboard</h2>
        <p>Give your dashboard a memorable name.</p>
        <input
          type="text"
          className="name-input"
          placeholder="e.g., Q3 Sales Dashboard"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleNameSubmit()}
          autoFocus
        />
        <button className="btn btn-primary name-submit" onClick={handleNameSubmit}>
          Launch Dashboard →
        </button>
        <button className="btn btn-secondary" style={{ marginTop: '10px' }} onClick={() => setStep('upload')}>← Back</button>
      </div>
    </div>
  );

  const renderPlayground = () => (
    <div className="playground-main">
      {/* Left: Chat panel */}
      <div className="chat-panel">
        <div className="chat-header">
          <span>💬 AI Assistant</span>
          <span className="chat-badge">{dashboardName}</span>
        </div>
        <div className="chat-messages">
          <div className="chat-message system">
            <p>Describe a widget or dashboard change, and I'll add it to your grid.</p>
          </div>
        </div>
        <div className="chat-input-area">
          <textarea
            className="chat-input"
            placeholder="e.g., a sales chart by region"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleGenerateWidget();
              }
            }}
            disabled={isLocked}
            rows={2}
          />
          <button
            className="chat-send"
            onClick={handleGenerateWidget}
            disabled={isLocked || !aiPrompt.trim() || isGenerating}
          >
            {isGenerating ? '⏳' : '➤'}
          </button>
        </div>
        <div className="chat-status">
          <span className={`status-dot ${status.state}`}></span>
          <span>{status.text}</span>
        </div>
      </div>

      {/* Right: Grid panel */}
      <div className="grid-panel">
        <div className="banner">
          <b>Dashboard:</b> {dashboardName}
          <span className="file-badge">{uploadedFile ? `📎 ${uploadedFile.name}` : 'No file'}</span>
          <a href="#" onClick={() => { setStep('upload'); setUploadedFile(null); }}>Change</a>
        </div>

        <div className="toolbar-row">
          <button className={`btn ${isLocked ? 'btn-locked' : 'btn-unlocked'}`} onClick={() => setIsLocked(!isLocked)}>
            {isLocked ? '🔒 Locked' : '🔓 Unlocked'}
          </button>
          <button className={`btn ${autoLayoutMode ? 'btn-primary' : 'btn-secondary'}`} onClick={toggleAutoLayout}>
            ✨ {autoLayoutMode ? 'Auto Layout On' : 'Auto Layout Off'}
          </button>
          <button className="btn btn-primary" onClick={addWidget} disabled={isLocked}>
            ➕ Quick Widget
          </button>
          <button className="btn btn-danger" onClick={resetLayout}>🔄 Reset</button>
          <button className="btn btn-success" onClick={saveLayout} disabled={!dashboardName}>
            💾 Save Layout
          </button>
        </div>

        <div className="grid-container">
          <GridLayout
            className="layout"
            layout={currentLayout}
            cols={BREAKPOINT_COLS[currentBreakpoint] || 12}
            rowHeight={60}
            width={gridWidth}
            autoSize={true}   // ← this makes the grid height fit the content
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
                  data={widget.data}
                  color={widget.color}
                  isLocked={isLocked}
                  onRemove={removeWidget}
                  onEditTitle={editWidgetTitle}
                  onEditColor={editWidgetColor}
                />
              </div>
            ))}
          </GridLayout>
        </div>
      </div>
    </div>
  );

  // ---- Main render ----
  return (
    <div className="app">
      <div className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <button className="sidebar-toggle-btn" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
          {sidebarCollapsed ? '☰' : '◀'}
        </button>
        {!sidebarCollapsed && (
          <>
            <div className="search-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Search dashboards
            </div>

            <div className="sec-label">Upload Status</div>
            <div className="upload-status">
              {uploadedFile ? (
                <span>✅ {uploadedFile.name}</span>
              ) : (
                <span>⏳ No file uploaded</span>
              )}
            </div>

            <div className="sec-label">Saved Layouts</div>
            {Object.keys(savedLayouts).length === 0 ? (
              <div className="empty-message">No saved layouts</div>
            ) : (
              Object.keys(savedLayouts).map(name => (
                <div
                  key={name}
                  className={`proj-item ${selectedLayout === name ? 'active-load' : ''}`}
                  onClick={() => loadLayout(name)}
                >
                  <div className="proj-thumb" style={{ background: 'var(--accent-soft)' }}></div>
                  <div className="proj-meta">
                    <div className="proj-name">{name}</div>
                    <div className="proj-date">Click to load</div>
                  </div>
                  <button
                    className="layout-delete"
                    onClick={(e) => { e.stopPropagation(); deleteLayout(name); }}
                    style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}
                  >🗑️</button>
                </div>
              ))
            )}

            <div className="sec-label">Quick Actions</div>
            <div className="proj-item" onClick={resetLayout}>
              <div className="proj-thumb dark"></div>
              <div className="proj-meta">
                <div className="proj-name">Reset to Default</div>
                <div className="proj-date">Starter dashboard</div>
              </div>
            </div>

            <div className="sidebar-footer">Dashboard Generator · v0.4</div>
          </>
        )}
      </div>

      <div className="main">
        {step === 'welcome' && renderWelcome()}
        {step === 'upload' && renderUpload()}
        {step === 'name' && renderName()}
        {step === 'playground' && renderPlayground()}
      </div>
    </div>
  );
}

export default App;