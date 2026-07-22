import React from 'react';
import GridLayout from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
// import Widget from '../widgets/Widget';
// import { BREAKPOINT_COLS } from '../../constants/gridConfig';
import Widget from '../widgets/Widget';
import { BREAKPOINT_COLS } from '../../constants/GridConfig';

const DashboardGrid = ({
  widgets,
  currentLayout,
  currentBreakpoint,
  gridWidth,
  isLocked,
  onLayoutChange,
  onRemoveWidget,
  onEditTitle,
  onEditColor,
}) => (
  <div className="grid-container">
    <GridLayout
      className="layout"
      layout={currentLayout}
      cols={BREAKPOINT_COLS[currentBreakpoint] || 12}
      rowHeight={60}
      width={gridWidth}
      autoSize={true}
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
      {widgets.map((widget) => (
        <div key={widget.id} className={`grid-item ${isLocked ? 'locked' : ''}`}>
          <Widget
            id={widget.id}
            title={widget.title}
            type={widget.type}
            data={widget.data}
            color={widget.color}
            isLocked={isLocked}
            onRemove={onRemoveWidget}
            onEditTitle={onEditTitle}
            onEditColor={onEditColor}
          />
        </div>
      ))}
    </GridLayout>
  </div>
);

export default DashboardGrid;