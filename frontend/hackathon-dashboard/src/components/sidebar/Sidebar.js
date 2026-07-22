import React, { useState, useEffect, useMemo, useRef } from 'react';
import './Sidebar.css';

const Sidebar = ({
  collapsed,
  onToggleCollapsed,
  savedLayouts = {},
  selectedLayout,
  onLoadLayout,
  onDeleteLayout,
  onResetLayout,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadedFilesList, setUploadedFilesList] = useState([]);

  // Dynamic Resizing State (Width in pixels)
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const isResizing = useRef(false);

  // Load uploaded files from localStorage
  const loadStoredFiles = () => {
    try {
      const stored = JSON.parse(localStorage.getItem('uploaded_files') || '[]');
      setUploadedFilesList(stored);
    } catch (e) {
      console.error('Failed to load stored files:', e);
    }
  };

  useEffect(() => {
    loadStoredFiles();

    const handleStorageUpdate = () => {
      loadStoredFiles();
    };

    window.addEventListener('uploaded_files_updated', handleStorageUpdate);
    window.addEventListener('storage', handleStorageUpdate);

    return () => {
      window.removeEventListener('uploaded_files_updated', handleStorageUpdate);
      window.removeEventListener('storage', handleStorageUpdate);
    };
  }, []);

  useEffect(() => {
    if (!collapsed) {
      loadStoredFiles();
    }
  }, [collapsed]);

  // Drag-to-Resize Handlers
  const startResizing = (e) => {
    e.preventDefault();
    if (collapsed) return; // Prevent resizing when collapsed

    isResizing.current = true;
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', stopResizing);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  const handleMouseMove = (e) => {
    if (!isResizing.current) return;

    // Calculate width relative to the left edge of the viewport
    const newWidth = e.clientX;
    // Set bounds: min 200px, max 500px
    if (newWidth >= 200 && newWidth <= 500) {
      setSidebarWidth(newWidth);
    }
  };

  const stopResizing = () => {
    isResizing.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', stopResizing);
    document.body.style.cursor = 'default';
    document.body.style.userSelect = 'auto';
  };

  useEffect(() => {
    return () => stopResizing();
  }, []);

  const handleRemoveStoredFile = (fileId) => {
    const updated = uploadedFilesList.filter((item) => item.id !== fileId);
    setUploadedFilesList(updated);
    localStorage.setItem('uploaded_files', JSON.stringify(updated));
  };

  const handleClearAllFiles = () => {
    setUploadedFilesList([]);
    localStorage.removeItem('uploaded_files');
  };

  const layoutNames = Object.keys(savedLayouts);

  const filteredLayouts = useMemo(() => {
    if (!searchQuery.trim()) return layoutNames;
    return layoutNames.filter((name) =>
      name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [layoutNames, searchQuery]);

  return (
    <aside 
      className={`sidebar ${collapsed ? 'collapsed' : ''}`} 
      style={!collapsed ? { width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` } : {}}
      aria-label="Sidebar navigation"
    >
      {/* Draggable Resize Handle on the Right Border */}
      {!collapsed && (
        <div 
          className="sidebar-resize-handle" 
          onMouseDown={startResizing}
          title="Drag to expand sidebar right"
        />
      )}

      <button
        type="button"
        className="sidebar-toggle-btn"
        onClick={onToggleCollapsed}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? '☰' : '◀'}
      </button>

      {!collapsed && (
        <>
          <div className="search-box">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search dashboards..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
              >
                ✕
              </button>
            )}
          </div>

          {/* Upload Status Section */}
          <div className="sec-label-row">
            <span className="sec-label">Upload Status ({uploadedFilesList.length})</span>
            {uploadedFilesList.length > 0 && (
              <button type="button" className="btn-clear-all" onClick={handleClearAllFiles}>
                Clear All
              </button>
            )}
          </div>

          <div className="upload-status-container">
            {uploadedFilesList.length === 0 ? (
              <div className="upload-status empty">⏳ No files uploaded</div>
            ) : (
              <div className="upload-file-stack">
                {uploadedFilesList.map((file) => (
                  <div key={file.id} className="uploaded-file-item">
                    <div className="file-info">
                      <span className="file-icon">✅</span>
                      <div className="file-details">
                        <div className="file-title" title={file.name}>
                          {file.name}
                        </div>
                        <div className="file-sub">{file.size}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-delete-file"
                      title="Remove file"
                      onClick={() => handleRemoveStoredFile(file.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Saved Layouts Section */}
          <div className="sec-label">Saved Layouts</div>
          <div className="layouts-list">
            {layoutNames.length === 0 ? (
              <div className="empty-message">No saved layouts</div>
            ) : filteredLayouts.length === 0 ? (
              <div className="empty-message">No matching layouts</div>
            ) : (
              filteredLayouts.map((name) => (
                <div
                  key={name}
                  className={`proj-item ${selectedLayout === name ? 'active-load' : ''}`}
                  onClick={() => onLoadLayout(name)}
                >
                  <div className="proj-thumb" />
                  <div className="proj-meta">
                    <div className="proj-name" title={name}>{name}</div>
                    <div className="proj-date">Click to load</div>
                  </div>
                  <button
                    type="button"
                    className="layout-delete"
                    title="Delete layout"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteLayout(name);
                    }}
                  >
                    🗑️
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="sec-label">Quick Actions</div>
          <div className="proj-item" onClick={onResetLayout}>
            <div className="proj-thumb dark" />
            <div className="proj-meta">
              <div className="proj-name">Reset to Default</div>
              <div className="proj-date">Starter dashboard</div>
            </div>
          </div>

          <footer className="sidebar-footer">
            Dashboard Generator · v0.4
          </footer>
        </>
      )}
    </aside>
  );
};

export default Sidebar;