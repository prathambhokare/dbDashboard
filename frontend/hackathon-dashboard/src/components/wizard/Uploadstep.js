import React, { useState, useRef } from 'react';
import './css/UploadStep.css';

const UploadStep = ({ onFilesSelected, onConnectIntegration, onBack }) => {
  const [activeTab, setActiveTab] = useState('files');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const fileInputRef = useRef(null);

  // Form states for external sources
  const [bigQueryConfig, setBigQueryConfig] = useState({ projectId: '', dataset: '', query: '' });
  const [oracleConfig, setOracleConfig] = useState({ host: '', port: '1521', serviceName: '', user: '', password: '' });
  const [gcsConfig, setGcsConfig] = useState({ bucketName: '', filePath: '', accessKey: '' });

  // Helper function to update localStorage with new items
  const saveFilesToLocalStorage = (newItems) => {
    try {
      const existing = JSON.parse(localStorage.getItem('uploaded_files') || '[]');
      // Store simple metadata since File objects don't serialize directly
      const formattedItems = newItems.map((item) => ({
        id: Date.now() + Math.random().toString(36).substr(2, 4),
        name: item.name,
        size: item.size ? `${(item.size / 1024).toFixed(1)} KB` : 'Cloud Data',
        type: item.type || 'database',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }));

      const updatedList = [...existing, ...formattedItems];
      localStorage.setItem('uploaded_files', JSON.stringify(updatedList));

      // Trigger custom storage event so Sidebar updates instantly in real time
      window.dispatchEvent(new Event('uploaded_files_updated'));
    } catch (err) {
      console.error('Error saving to localStorage:', err);
    }
  };

  // Handle File Selections (Multiple)
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setSelectedFiles((prev) => [...prev, ...files]);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      setSelectedFiles((prev) => [...prev, ...files]);
    }
  };

  const removeFile = (indexToRemove) => {
    setSelectedFiles(selectedFiles.filter((_, idx) => idx !== indexToRemove));
  };

  const handleProceedFiles = () => {
    if (selectedFiles.length > 0) {
      saveFilesToLocalStorage(selectedFiles);
      if (onFilesSelected) onFilesSelected(selectedFiles);
    }
  };

  const handleConnectSource = (type, config) => {
    const cloudItem = [{ name: `${type.toUpperCase()}: ${config.projectId || config.serviceName || config.bucketName || 'Connection'}` }];
    saveFilesToLocalStorage(cloudItem);
    if (onConnectIntegration) onConnectIntegration({ type, config });
  };

  return (
    <div className="upload-step-container">
      <div className="upload-bg-glow" aria-hidden="true" />

      <div className="upload-card wide">
        {/* Header Section */}
        <div className="upload-header">
          <div className="upload-badge">
            <span className="badge-icon">⚡</span>
            <span className="badge-text">Data Source Selection</span>
          </div>
          <h2>Connect Your Data</h2>
          <p>Upload multi-format local files or connect directly to enterprise databases & cloud storage.</p>
        </div>

        {/* Source Switcher Tabs */}
        <div className="source-tabs">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'files' ? 'active' : ''}`}
            onClick={() => setActiveTab('files')}
          >
            📁 Local Files
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'bigquery' ? 'active' : ''}`}
            onClick={() => setActiveTab('bigquery')}
          >
            🔍 BigQuery
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'oracle' ? 'active' : ''}`}
            onClick={() => setActiveTab('oracle')}
          >
            🏛️ Oracle DB
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'gcs' ? 'active' : ''}`}
            onClick={() => setActiveTab('gcs')}
          >
            🪣 GCS Bucket
          </button>
        </div>

        {/* TAB 1: LOCAL FILES */}
        {activeTab === 'files' && (
          <div className="tab-content">
            <div
              className="drop-zone"
              onClick={() => fileInputRef.current.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <div className="drop-zone-icon">📤</div>
              <p className="drop-title">Click or drag multiple files here</p>
              <span className="drop-hint">Supported: CSV, JSON, Excel (.xlsx, .xls), TXT</span>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                style={{ display: 'none' }}
                accept=".csv,.json,.xlsx,.xls,.txt"
                multiple
              />
            </div>

            {/* Selected Files Queue */}
            {selectedFiles.length > 0 && (
              <div className="file-list">
                <h4>Selected Files ({selectedFiles.length}):</h4>
                <div className="file-chips">
                  {selectedFiles.map((file, idx) => (
                    <div key={idx} className="file-chip">
                      <span className="file-name">📄 {file.name}</span>
                      <span className="file-size">({(file.size / 1024).toFixed(1)} KB)</span>
                      <button
                        type="button"
                        className="btn-remove-file"
                        onClick={() => removeFile(idx)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: BIGQUERY */}
        {activeTab === 'bigquery' && (
          <div className="tab-content form-grid">
            <div className="form-group">
              <label>GCP Project ID</label>
              <input
                type="text"
                placeholder="e.g. my-gcp-project-123"
                value={bigQueryConfig.projectId}
                onChange={(e) => setBigQueryConfig({ ...bigQueryConfig, projectId: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Dataset Name</label>
              <input
                type="text"
                placeholder="e.g. analytics_warehouse"
                value={bigQueryConfig.dataset}
                onChange={(e) => setBigQueryConfig({ ...bigQueryConfig, dataset: e.target.value })}
              />
            </div>
            <div className="form-group full-width">
              <label>SQL Query / Table</label>
              <textarea
                rows="3"
                placeholder="SELECT * FROM `my-gcp-project.analytics.sales` LIMIT 1000;"
                value={bigQueryConfig.query}
                onChange={(e) => setBigQueryConfig({ ...bigQueryConfig, query: e.target.value })}
              />
            </div>
          </div>
        )}

        {/* TAB 3: ORACLE DB */}
        {activeTab === 'oracle' && (
          <div className="tab-content form-grid">
            <div className="form-group">
              <label>Host / IP Address</label>
              <input
                type="text"
                placeholder="oracle.company.com"
                value={oracleConfig.host}
                onChange={(e) => setOracleConfig({ ...oracleConfig, host: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Port</label>
              <input
                type="text"
                placeholder="1521"
                value={oracleConfig.port}
                onChange={(e) => setOracleConfig({ ...oracleConfig, port: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Service Name / SID</label>
              <input
                type="text"
                placeholder="ORCL"
                value={oracleConfig.serviceName}
                onChange={(e) => setOracleConfig({ ...oracleConfig, serviceName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="db_user"
                value={oracleConfig.user}
                onChange={(e) => setOracleConfig({ ...oracleConfig, user: e.target.value })}
              />
            </div>
            <div className="form-group full-width">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••••••"
                value={oracleConfig.password}
                onChange={(e) => setOracleConfig({ ...oracleConfig, password: e.target.value })}
              />
            </div>
          </div>
        )}

        {/* TAB 4: GCS BUCKET */}
        {activeTab === 'gcs' && (
          <div className="tab-content form-grid">
            <div className="form-group">
              <label>GCS Bucket Name</label>
              <input
                type="text"
                placeholder="my-company-data-bucket"
                value={gcsConfig.bucketName}
                onChange={(e) => setGcsConfig({ ...gcsConfig, bucketName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>File Path / Blob Name</label>
              <input
                type="text"
                placeholder="datasets/2026/sales_data.csv"
                value={gcsConfig.filePath}
                onChange={(e) => setGcsConfig({ ...gcsConfig, filePath: e.target.value })}
              />
            </div>
            <div className="form-group full-width">
              <label>Service Account Access Token / Key JSON</label>
              <textarea
                rows="3"
                placeholder="Paste key content or authorization token..."
                value={gcsConfig.accessKey}
                onChange={(e) => setGcsConfig({ ...gcsConfig, accessKey: e.target.value })}
              />
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="upload-footer">
          <button type="button" className="btn-back" onClick={onBack}>
            ← Back
          </button>

          {activeTab === 'files' ? (
            <button
              type="button"
              className="btn-submit"
              disabled={selectedFiles.length === 0}
              onClick={handleProceedFiles}
            >
              Continue with {selectedFiles.length > 0 ? `${selectedFiles.length} File(s)` : 'Files'} 🚀
            </button>
          ) : (
            <button
              type="button"
              className="btn-submit"
              onClick={() => {
                if (activeTab === 'bigquery') handleConnectSource('bigquery', bigQueryConfig);
                if (activeTab === 'oracle') handleConnectSource('oracle', oracleConfig);
                if (activeTab === 'gcs') handleConnectSource('gcs', gcsConfig);
              }}
            >
              Connect & Query ⚡
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadStep;