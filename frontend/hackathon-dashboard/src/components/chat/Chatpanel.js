import React, { useState, useRef, useEffect } from 'react';
import './Chatpanel.css'

const DASHBOARD_QUICK_ACTIONS = [
  { icon: '⚡', text: 'Generate KPI Summary Cards' },
  { icon: '📈', text: 'Add Revenue vs Expense Trend' },
  { icon: '🗺️', text: 'Create Regional Sales Breakdown' },
  { icon: '📋', text: 'Add Recent Orders Data Table' },
];

const ChatPanel = ({
  dashboardName,
  aiPrompt,
  onPromptChange,
  onGenerate,
  isLocked,
  isGenerating,
  status = { state: 'idle', text: 'Ready' },
  isCollapsed,
  onToggleCollapse,
  orientation,
  onToggleOrientation,
}) => {
  // Resizable Panel State
  const [panelWidth, setPanelWidth] = useState(340);
  const [panelHeight, setPanelHeight] = useState(240);
  const isResizing = useRef(false);

  // Speech Recognition State
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join('');
        onPromptChange(transcript);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, [onPromptChange]);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Voice dictation is not supported in this browser.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  // Drag-to-Resize Handlers
  const startResizing = (e) => {
    e.preventDefault();
    isResizing.current = true;
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', stopResizing);
    document.body.style.cursor = orientation === 'vertical' ? 'col-resize' : 'row-resize';
    document.body.style.userSelect = 'none';
  };

  const handleMouseMove = (e) => {
    if (!isResizing.current) return;

    if (orientation === 'vertical') {
      const newWidth = window.innerWidth - e.clientX;
      if (newWidth >= 260 && newWidth <= 650) {
        setPanelWidth(newWidth);
      }
    } else {
      const newHeight = window.innerHeight - e.clientY;
      if (newHeight >= 150 && newHeight <= 500) {
        setPanelHeight(newHeight);
      }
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

  if (isCollapsed) {
    return (
      <button 
        type="button" 
        className={`chat-panel-collapsed-btn ${orientation}`}
        onClick={onToggleCollapse}
        title="Expand Dashboard Assistant"
      >
        <span className="sparkle-glow">📊</span>
        <span className="btn-label">Dashboard Copilot</span>
      </button>
    );
  }

  const dynamicStyle = orientation === 'vertical' 
    ? { width: `${panelWidth}px` } 
    : { height: `${panelHeight}px` };

  return (
    <aside className={`chat-panel ${orientation}`} style={dynamicStyle}>
      {/* Draggable Resize Handle */}
      <div 
        className={`resize-handle ${orientation}`} 
        onMouseDown={startResizing}
        title="Drag to resize panel"
      />

      {/* Dashboard Copilot Header */}
      <div className="chat-header">
        <div className="chat-header-title">
          <div className={`copilot-avatar ${isGenerating ? 'active-ai' : ''}`}>
            <span className="avatar-icon">📊</span>
            <span className="online-indicator"></span>
          </div>
          <div className="copilot-meta">
            <h3>Dashboard Assistant</h3>
            <span className="chat-badge">{dashboardName || 'Live Workspace'}</span>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="chat-controls">
          <button
            type="button"
            className="control-icon-btn"
            onClick={onToggleOrientation}
            title={orientation === 'vertical' ? 'Dock to bottom' : 'Dock to side'}
          >
            {orientation === 'vertical' ? '⬇️' : '➡️'}
          </button>
          <button
            type="button"
            className="control-icon-btn"
            onClick={onToggleCollapse}
            title="Collapse panel"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Body Content */}
      <div className="chat-body">
        <div className="chat-messages">
          <div className="chat-message system-card">
            <span className="card-sparkle">💡</span>
            <p>Tell me what widgets, metrics, or layout changes you want to apply to this dashboard.</p>
          </div>
        </div>

        {/* Contextual Dashboard Suggestions */}
        <div className="chat-quick-prompts">
          {DASHBOARD_QUICK_ACTIONS.map((action, idx) => (
            <button
              key={idx}
              type="button"
              className="quick-chip-btn"
              onClick={() => onPromptChange(action.text)}
              disabled={isLocked || isGenerating}
            >
              <span className="chip-icon">{action.icon}</span>
              <span>{action.text}</span>
            </button>
          ))}
        </div>

        {/* Voice-Enabled Input Area */}
        <div className="chat-input-wrapper">
          <div className={`chat-input-box ${isListening ? 'listening' : ''}`}>
            <textarea
              className="chat-input"
              placeholder={isListening ? 'Listening... Speak your command' : 'Type or speak a widget prompt...'}
              value={aiPrompt}
              onChange={(e) => onPromptChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (aiPrompt.trim() && !isLocked && !isGenerating) {
                    onGenerate();
                  }
                }
              }}
              disabled={isLocked}
              rows={orientation === 'horizontal' ? 1 : 2}
            />

            {/* Custom SVG Microphone Button */}
            <button
              type="button"
              className={`mic-btn ${isListening ? 'active' : ''}`}
              onClick={toggleVoiceInput}
              title={isListening ? 'Stop Listening' : 'Dictate with Microphone'}
              disabled={isLocked}
            >
              {isListening ? (
                /* Live Waveform Bar Animation when active */
                <div className="wave-bars">
                  <span className="bar"></span>
                  <span className="bar"></span>
                  <span className="bar"></span>
                </div>
              ) : (
                /* Crisp SVG Mic Icon */
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" y1="19" x2="12" y2="22"/>
                </svg>
              )}
            </button>

            {/* Submit Action */}
            <button
              type="button"
              className="chat-send-btn"
              onClick={onGenerate}
              disabled={isLocked || !aiPrompt.trim() || isGenerating}
              title="Add to Dashboard"
            >
              {isGenerating ? <span className="spinner">⏳</span> : '🚀'}
            </button>
          </div>

          {/* Status Indicator */}
          <div className="chat-status">
            <span className={`status-dot ${isListening ? 'listening' : status.state || 'idle'}`}></span>
            <span className="status-text">
              {isListening ? 'Listening...' : status.text || 'Dashboard Copilot Ready'}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ChatPanel;