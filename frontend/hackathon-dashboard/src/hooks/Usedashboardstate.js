import { useState, useEffect } from 'react';
import { buildAutoLayout, getWidgetSize, BREAKPOINT_COLS } from '../constants/GridConfig';
import { COLOR_PALETTE } from '../constants/Color';
import { buildDataForType, generateWidgetFromPrompt } from '../constants/Aiwidgetgenerator';
import { INITIAL_WIDGETS, buildInitialLayout } from '../constants/Initialwidgets';

// Local Mock Response Data for Hackathon Demo
import saasDashboardData from '../data/saas_dashboard.json';

const STORAGE_KEY = 'dashboard_saved_layouts';

export const useDashboardState = (currentBreakpoint) => {
  const [widgets, setWidgets] = useState(INITIAL_WIDGETS);
  const [layouts, setLayouts] = useState(buildInitialLayout());
  const [isLocked, setIsLocked] = useState(false);

  // Initialize saved layouts from localStorage
  const [savedLayouts, setSavedLayouts] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch (e) {
      console.error('Failed to load saved layouts from storage:', e);
      return {};
    }
  });

  const [selectedLayout, setSelectedLayout] = useState('');
  const [autoLayoutMode, setAutoLayoutMode] = useState(false);

  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState({ state: 'idle', text: 'Idle' });

  // Sync saved layouts to localStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedLayouts));
    } catch (e) {
      console.error('Failed to persist layouts to localStorage:', e);
    }
  }, [savedLayouts]);

  const currentLayout = (layouts && layouts[currentBreakpoint]) || (layouts && layouts.lg) || [];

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
    setWidgets((prev) => prev.map((w) => (w.id === id ? { ...w, title: newTitle } : w)));

  const editWidgetColor = (id, colorName) =>
    setWidgets((prev) => prev.map((w) => (w.id === id ? { ...w, color: colorName } : w)));

  const removeWidget = (id) => {
    if (isLocked) return;
    setWidgets((prev) => {
      const next = prev.filter((w) => w.id !== id);
      if (autoLayoutMode) {
        setLayouts(buildAutoLayout(next));
      } else {
        setLayouts((prevLayouts) => {
          const newLayouts = { ...prevLayouts };
          Object.keys(prevLayouts).forEach((bp) => {
            newLayouts[bp] = prevLayouts[bp].filter((item) => item.i !== id);
          });
          return newLayouts;
        });
      }
      return next;
    });
  };

  const appendWidget = (newWidget) => {
    setWidgets((prev) => {
      const next = [...prev, newWidget];
      if (autoLayoutMode) {
        setLayouts(buildAutoLayout(next));
      } else {
        setLayouts((prevLayouts) => {
          const newLayouts = { ...prevLayouts };
          Object.keys(BREAKPOINT_COLS).forEach((bp) => {
            const { w, h } = getWidgetSize(newWidget.type, bp);
            newLayouts[bp] = [...(prevLayouts[bp] || []), { i: newWidget.id, x: 0, y: 0, w, h }];
          });
          return newLayouts;
        });
      }
      return next;
    });
  };

  const addWidget = () => {
    if (isLocked) return;
    const newId = `widget-${Date.now()}`;
    const color = COLOR_PALETTE[widgets.length % COLOR_PALETTE.length].name;
    const newWidget = { id: newId, type: 'stats', title: `New Widget ${widgets.length + 1}`, color, data: buildDataForType('stats', '') };
    appendWidget(newWidget);
  };

  /**
   * Action to apply dynamic dashboard structure received from JSON or API
   */
  const applyDashboardPayload = (payload) => {
    if (!payload || !payload.widgets) return;

    setWidgets(payload.widgets);

    if (payload.layouts && Object.keys(payload.layouts).length > 0) {
      setLayouts(payload.layouts);
    } else {
      setLayouts(buildAutoLayout(payload.widgets));
    }

    if (payload.dashboardName) {
      setSelectedLayout(payload.dashboardName);
    }
  };

  /**
   * Generates or loads dashboard from prompt
   * Temporarily reads from saas_dashboard.json mock data
   */
  const generateWidget = async () => {
    if (isLocked || !aiPrompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setStatus({ state: 'loading', text: 'Building Dashboard Layout…' });

    try {
      // Simulated 600ms network delay for hackathon demo
      await new Promise((resolve) => setTimeout(resolve, 600));

      // Load mock JSON data from src/data/saas_dashboard.json
      applyDashboardPayload(saasDashboardData);

      setAiPrompt('');
      setStatus({ state: 'ok', text: 'Dashboard loaded from JSON' });
    } catch (err) {
      console.error('Failed to generate/load layout:', err);
      setStatus({ state: 'err', text: 'Failed to load layout' });
    } finally {
      setIsGenerating(false);
    }
  };

  const saveLayout = (dashboardName) => {
    const nameToSave = (dashboardName || selectedLayout || '').trim();

    if (!nameToSave) {
      alert('Please enter a name for your dashboard.');
      return;
    }

    setSavedLayouts((prev) => ({
      ...prev,
      [nameToSave]: {
        layouts: JSON.parse(JSON.stringify(layouts)),
        widgets: JSON.parse(JSON.stringify(widgets)),
        updatedAt: new Date().toISOString(),
      },
    }));

    setSelectedLayout(nameToSave);
    setStatus({ state: 'ok', text: `Saved "${nameToSave}"` });
  };

  const loadLayout = (name) => {
    if (savedLayouts[name]) {
      setLayouts(JSON.parse(JSON.stringify(savedLayouts[name].layouts)));
      setWidgets(JSON.parse(JSON.stringify(savedLayouts[name].widgets)));
      setSelectedLayout(name);
      setStatus({ state: 'ok', text: `Loaded "${name}"` });
    }
  };

  const deleteLayout = (name) => {
    setSavedLayouts((prev) => {
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
    setSelectedLayout((prev) => (prev === name ? '' : prev));
  };

  const resetLayout = () => {
    setLayouts(buildAutoLayout(INITIAL_WIDGETS));
    setWidgets(INITIAL_WIDGETS);
    setSelectedLayout('');
    setStatus({ state: 'idle', text: 'Reset to default' });
  };

  return {
    // state
    widgets, layouts, currentLayout, isLocked, savedLayouts, selectedLayout, autoLayoutMode,
    aiPrompt, isGenerating, status,
    // setters needed directly by App
    setIsLocked, setAiPrompt, setSelectedLayout,
    // actions
    toggleAutoLayout, onLayoutChange, editWidgetTitle, editWidgetColor, removeWidget,
    addWidget, generateWidget, applyDashboardPayload, saveLayout, loadLayout, deleteLayout, resetLayout,
  };
};