import React, { useEffect } from 'react';
import { ThemeProvider, CssBaseline, Box, AppBar, Toolbar, Typography, Button, Drawer } from '@mui/material';
import theme from './theme';
import { useDashboard } from './hooks/useDashboard';
import DashboardCanvas from './components/Canvas/DashboardCanvas';
import DashboardGallery from './components/Sidebar/DashboardGallery';
import WidgetLibrary from './components/Sidebar/WidgetLibrary';
import AIChat from './components/Sidebar/AIChat';
import { parseCSV } from './utils/csvParser';
import { generateDashboardFromData } from './utils/dashboardGenerator';
import { rawCSV } from './sampleData/rawCSV';

const drawerWidth = 320;

function App() {
  const {
    widgets,
    addWidget,
    removeWidget,
    updateWidget,
    updatePositions,
    loadWidgets,
    saveDashboard,
    clearDashboard,
  } = useDashboard([]);

  // Load sample data on mount
  useEffect(() => {
    const data = parseCSV(rawCSV);
    const generated = generateDashboardFromData(data);
    loadWidgets(generated);
  }, []);

  // --- Handlers for sidebar actions ---

  // Add a new widget from the library (typed widget)
  const handleAddWidget = (type) => {
    // For simplicity, we'll add a placeholder with empty data
    // In a real app, you might open a modal to configure it.
    const title = type.charAt(0).toUpperCase() + type.slice(1);
    addWidget(type, {
      title: `New ${title}`,
      data: {
        value: 'N/A',
        labels: ['A', 'B', 'C'],
        values: [10, 20, 30],
      },
    });
  };

  // Add a widget from AI chat (can be HTML or typed)
  const handleAddAIWidget = (aiWidget) => {
    // aiWidget = { id, title, html, data, type, ... }
    // We'll use addWidget with a custom type 'html' and store the html in data
    addWidget(aiWidget.type || 'html', {
      title: aiWidget.title || 'AI Widget',
      data: aiWidget.data || {},
      html: aiWidget.html || null,
      config: aiWidget.config || {},
    });
  };

  // Save the current dashboard (prompt for name in real app)
  const handleSave = () => {
    const name = prompt('Enter dashboard name:') || 'Untitled';
    saveDashboard(name);
    alert(`Dashboard "${name}" saved!`);
  };

  // Export dashboard as JSON
  const handleExport = () => {
    const json = JSON.stringify(widgets, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dashboard.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh' }}>
        {/* Top App Bar */}
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
          <Toolbar>
            <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
              AI Dashboard Studio
            </Typography>
            <Button color="inherit" onClick={() => window.location.reload()}>
              Reload Sample
            </Button>
            <Button color="inherit" onClick={handleSave}>
              Save
            </Button>
            <Button color="inherit" onClick={handleExport}>
              Export
            </Button>
            <Button color="inherit" onClick={clearDashboard}>
              Clear
            </Button>
          </Toolbar>
        </AppBar>

        {/* Sidebar (Drawer) */}
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', mt: 8 },
          }}
        >
          <Box sx={{ overflow: 'auto', p: 2 }}>
            {/* We'll use three tabs inside the sidebar: Gallery, Widgets, AI */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="h6" gutterBottom>
                Dashboard Gallery
              </Typography>
              <DashboardGallery onLoadDashboard={(id) => console.log('Load dashboard', id)} />

              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Widget Library
              </Typography>
              <WidgetLibrary onAddWidget={handleAddWidget} />

              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                AI Assistant
              </Typography>
              <AIChat onAddWidget={handleAddAIWidget} />
            </Box>
          </Box>
        </Drawer>

        {/* Main content area */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 2,
            mt: 8,
            ml: `${drawerWidth}px`,
            height: 'calc(100vh - 64px)', // subtract app bar height
            overflow: 'hidden',
          }}
        >
          <DashboardCanvas
            items={widgets}
            onItemsChange={updatePositions}
            onRemoveWidget={removeWidget}
            onLockToggle={(id) => {
              const w = widgets.find((w) => w.id === id);
              if (w) updateWidget(id, { isStatic: !w.isStatic });
            }}
          />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;