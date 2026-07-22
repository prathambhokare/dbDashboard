import React, { useState } from 'react';
import ChatPanel from '../components/chat/Chatpanel';
import DashboardPanel from '../components/dashboard/Dashboardpanel';
import './Playground.css';

const Playground = ({ 
  dashboardName, 
  uploadedFile, 
  onChangeFile, 
  gridWidth, 
  currentBreakpoint, 
  dashboard,
  // New props to control playground background style dynamically
  backgroundColor = '#f8fafc',
  backgroundVariant = 'plain', // 'plain', 'dots', or 'grid'
}) => {
  const [isChatCollapsed, setIsChatCollapsed] = useState(false);
  const [chatOrientation, setChatOrientation] = useState('vertical'); // 'vertical' or 'horizontal'

  // Dynamic CSS custom variables passed via style prop
  const dynamicStyles = {
    '--playground-bg': backgroundColor,
  };

  return (
    <div 
      className={`playground-main orientation-${chatOrientation} ${isChatCollapsed ? 'chat-collapsed' : ''} bg-variant-${backgroundVariant}`}
      style={dynamicStyles}
    >
      <DashboardPanel
        dashboardName={dashboardName}
        uploadedFile={uploadedFile}
        onChangeFile={onChangeFile}
        isLocked={dashboard.isLocked}
        onToggleLock={() => dashboard.setIsLocked(!dashboard.isLocked)}
        autoLayoutMode={dashboard.autoLayoutMode}
        onToggleAutoLayout={dashboard.toggleAutoLayout}
        onAddWidget={dashboard.addWidget}
        onReset={dashboard.resetLayout}
        onSave={() => dashboard.saveLayout(dashboardName)}
        widgets={dashboard.widgets}
        currentLayout={dashboard.currentLayout}
        currentBreakpoint={currentBreakpoint}
        gridWidth={gridWidth}
        onLayoutChange={dashboard.onLayoutChange}
        onRemoveWidget={dashboard.removeWidget}
        onEditTitle={dashboard.editWidgetTitle}
        onEditColor={dashboard.editWidgetColor}
      />

      <ChatPanel
        dashboardName={dashboardName}
        aiPrompt={dashboard.aiPrompt}
        onPromptChange={dashboard.setAiPrompt}
        onGenerate={dashboard.generateWidget}
        isLocked={dashboard.isLocked}
        isGenerating={dashboard.isGenerating}
        status={dashboard.status}
        isCollapsed={isChatCollapsed}
        onToggleCollapse={() => setIsChatCollapsed(!isChatCollapsed)}
        orientation={chatOrientation}
        onToggleOrientation={() => 
          setChatOrientation((prev) => (prev === 'vertical' ? 'horizontal' : 'vertical'))
        }
      />
    </div>
  );
};

export default Playground;