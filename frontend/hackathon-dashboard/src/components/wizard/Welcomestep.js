import React from 'react';
import './css/Welcomestep.css';

const WelcomeStep = ({ onStart }) => (
  <div className="welcome-step-container">
    {/* Decorative background glow */}
    <div className="welcome-bg-glow" aria-hidden="true" />

    <div className="welcome-card wide">
      {/* Left Column: Headline, Description & Actions */}
      <div className="welcome-content">
        {/* Welcome Tagline with AI Badge */}
        <div className="welcome-badge">
          <span className="badge-icon">✨</span>
          <span className="badge-text">Welcome to dbDashboard · AI Powered</span>
        </div>

        <h1 className="welcome-title">
          Build custom dashboards effortlessly <span className="brand-highlight">with AI.</span>
        </h1>
        
        <p className="welcome-subtitle">
          Transform your raw data into intelligent, interactive visualizations in seconds. Just upload your dataset and let AI generate insightful layouts automatically.
        </p>

        <div className="welcome-actions">
          <button 
            type="button" 
            className="btn-start-primary" 
            onClick={onStart}
          >
            <span>✨ Generate with AI</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>

      {/* Right Column: AI Feature Preview Cards */}
      <div className="welcome-preview-grid">
        <div className="preview-card">
          <div className="preview-icon">🤖</div>
          <div>
            <h3>Smart Widget Generation</h3>
            <p>AI selects the best chart types and metrics tailored to your dataset.</p>
          </div>
        </div>

        <div className="preview-card">
          <div className="preview-icon">⚡</div>
          <div>
            <h3>Instant Insights</h3>
            <p>Automatically discover key trends, anomalies, and data summaries.</p>
          </div>
        </div>

        <div className="preview-card">
          <div className="preview-icon">🎨</div>
          <div>
            <h3>Customizable Layouts</h3>
            <p>Fine-tune, rearrange, or request new widgets with natural prompts.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default WelcomeStep;