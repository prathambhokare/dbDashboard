import React, { useState } from 'react';
import './App.css';

import WelcomeStep from './components/wizard/Welcomestep';
import { useWizardFlow } from './hooks/Usewizardflow';
import Sidebar from './components/sidebar/Sidebar';
import { useResponsiveGrid } from './hooks/Userresponsivegrid';
import { useDashboardState } from './hooks/Usedashboardstate';
import UploadStep from './components/wizard/Uploadstep';
import NameStep from './components/wizard/ Namestep';
import Playground from './hooks/Playground';

function App() {
  const wizard = useWizardFlow();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const { currentBreakpoint, gridWidth } = useResponsiveGrid({
    sidebarCollapsed,
    chatPanelWidth: 320,
  });

  const dashboard = useDashboardState(currentBreakpoint);

  return (
    <div className="app">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed(!sidebarCollapsed)}
        uploadedFile={wizard.uploadedFile}
        savedLayouts={dashboard.savedLayouts}
        selectedLayout={dashboard.selectedLayout}
        onLoadLayout={dashboard.loadLayout}
        onDeleteLayout={dashboard.deleteLayout}
        onResetLayout={dashboard.resetLayout}
      />

      <div className="main">
        {wizard.step === 'welcome' && <WelcomeStep onStart={wizard.goToUpload} />}
        
        {wizard.step === 'upload' && (
          <UploadStep 
            onFilesSelected={(files) => {
              // Passes the first selected file to advance wizard
              wizard.selectFile(files[0]);
            }} 
            onConnectIntegration={(integration) => {
              // Advances wizard when BigQuery / Oracle / GCS is connected
              wizard.selectFile({ name: `${integration.type.toUpperCase()} Integration` });
            }}
            onBack={wizard.goToWelcome} 
          />
        )}

        {wizard.step === 'name' && (
          <NameStep onSubmit={wizard.confirmName} onBack={wizard.goToUpload} />
        )}

        {wizard.step === 'playground' && (
          <Playground
            dashboardName={wizard.dashboardName}
            uploadedFile={wizard.uploadedFile}
            onChangeFile={wizard.changeFile}
            gridWidth={gridWidth}
            currentBreakpoint={currentBreakpoint}
            dashboard={dashboard}
          />
        )}
      </div>
    </div>
  );
}

export default App;