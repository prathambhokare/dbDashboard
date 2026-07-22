import React from 'react';

const Toolbar = ({
  isLocked,
  onToggleLock,
  autoLayoutMode,
  onToggleAutoLayout,
  onAddWidget,
  onReset,
  onSave,
  canSave,
}) => (
  <div className="toolbar-row">
    <button className={`btn ${isLocked ? 'btn-locked' : 'btn-unlocked'}`} onClick={onToggleLock}>
      {isLocked ? '🔒 Locked' : '🔓 Unlocked'}
    </button>
    <button className={`btn ${autoLayoutMode ? 'btn-primary' : 'btn-secondary'}`} onClick={onToggleAutoLayout}>
      ✨ {autoLayoutMode ? 'Auto Layout On' : 'Auto Layout Off'}
    </button>
    <button className="btn btn-primary" onClick={onAddWidget} disabled={isLocked}>
      ➕ Quick Widget
    </button>
    <button className="btn btn-danger" onClick={onReset}>🔄 Reset</button>
    <button className="btn btn-success" onClick={onSave} disabled={!canSave}>
      💾 Save Layout
    </button>
  </div>
);

export default Toolbar;