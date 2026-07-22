import React from 'react';
import DashboardBanner from './Dashboardbanner';
import Toolbar from '../toolbar/Toolbar';
import DashboardGrid from './Dashboardgrid';
// import DashboardBanner from './DashboardBanner';
// import Toolbar from './Toolbar';
// import DashboardGrid from './DashboardGrid';

const DashboardPanel = ({
  dashboardName,
  uploadedFile,
  onChangeFile,
  isLocked,
  onToggleLock,
  autoLayoutMode,
  onToggleAutoLayout,
  onAddWidget,
  onReset,
  onSave,
  widgets,
  currentLayout,
  currentBreakpoint,
  gridWidth,
  onLayoutChange,
  onRemoveWidget,
  onEditTitle,
  onEditColor,
}) => (
  <div className="grid-panel">
    <DashboardBanner
      dashboardName={dashboardName}
      uploadedFile={uploadedFile}
      onChangeFile={onChangeFile}
    />
    <Toolbar
      isLocked={isLocked}
      onToggleLock={onToggleLock}
      autoLayoutMode={autoLayoutMode}
      onToggleAutoLayout={onToggleAutoLayout}
      onAddWidget={onAddWidget}
      onReset={onReset}
      onSave={onSave}
      canSave={!!dashboardName}
    />
    <DashboardGrid
      widgets={widgets}
      currentLayout={currentLayout}
      currentBreakpoint={currentBreakpoint}
      gridWidth={gridWidth}
      isLocked={isLocked}
      onLayoutChange={onLayoutChange}
      onRemoveWidget={onRemoveWidget}
      onEditTitle={onEditTitle}
      onEditColor={onEditColor}
    />
  </div>
);

export default DashboardPanel;