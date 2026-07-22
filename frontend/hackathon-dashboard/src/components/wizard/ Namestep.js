import React, { useState } from 'react';
import './css/NameStep.css';

const SUGGESTIONS = [
  'Q3 Sales Overview',
  'Executive Summary',
  'Customer Analytics',
  'Performance Tracker',
];

const NameStep = ({ onSubmit, onBack }) => {
  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (nameInput.trim()) {
      setError('');
      onSubmit(nameInput.trim());
    } else {
      setError('Please enter a name for your dashboard.');
    }
  };

  const handleSelectSuggestion = (suggestion) => {
    setNameInput(suggestion);
    setError('');
  };

  return (
    <div className="name-step-container">
      <div className="name-bg-glow" aria-hidden="true" />

      <div className="name-card wide">
        {/* Badge & Title */}
        <div className="name-header">
          <div className="name-badge">
            <span className="badge-icon">✏️</span>
            <span className="badge-text">Final Step</span>
          </div>
          <h2>Name Your Dashboard</h2>
          <p>Give your project a descriptive title so you can easily identify and load it later.</p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="name-form">
          <div className={`input-group ${error ? 'has-error' : ''}`}>
            <input
              type="text"
              className="name-input"
              placeholder="e.g., Q3 Sales & Revenue Overview"
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (error) setError('');
              }}
              autoFocus
            />
            {error && <span className="error-message">⚠️ {error}</span>}
          </div>

          {/* Suggested Quick Names */}
          <div className="suggestions-container">
            <span className="suggestions-label">Suggestions:</span>
            <div className="suggestion-chips">
              {SUGGESTIONS.map((suggestion, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="chip-btn"
                  onClick={() => handleSelectSuggestion(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="name-footer">
            <button type="button" className="btn-back" onClick={onBack}>
              ← Back
            </button>
            <button type="submit" className="btn-submit">
              Launch Playground 🚀
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NameStep;