import React, { useState } from 'react';
import { COLOR_PALETTE, getColor } from '../../../src/constants/Color';
import WidgetContent from './WidgetContent';
import './Widget.css'

const Widget = ({ id, title, type, data, color, isLocked, onRemove, onEditTitle, onEditColor }) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [showColorPicker, setShowColorPicker] = useState(false);

  const widgetColor = getColor(color);

  const handleSaveTitle = () => {
    onEditTitle(id, editedTitle);
    setIsEditingTitle(false);
  };

  return (
    <div className="widget-container">
      <div
        className={`widget-header ${isLocked ? 'locked' : ''}`}
        style={{ borderLeft: `4px solid ${widgetColor.accent}` }}
      >
        <div className="widget-header-main">
          {isEditingTitle ? (
            <input
              type="text"
              className="widget-title-input"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onBlur={handleSaveTitle}
              onKeyPress={(e) => e.key === 'Enter' && handleSaveTitle()}
              autoFocus
            />
          ) : (
            <span className="widget-title" onDoubleClick={() => !isLocked && setIsEditingTitle(true)}>
              {title}
            </span>
          )}
          <span className="type-badge" style={{ background: widgetColor.soft, color: widgetColor.accent }}>
            {type}
          </span>
        </div>

        {!isLocked && (
          <div className="widget-header-actions">
            {/* Color Picker Trigger */}
            <div className="color-picker-wrapper">
              <button
                type="button"
                className="color-picker-btn"
                style={{ background: widgetColor.accent }}
                title="Change color theme"
                onClick={() => setShowColorPicker(!showColorPicker)}
              />

              {/* Popover Menu */}
              {showColorPicker && (
                <div className="color-popover">
                  {COLOR_PALETTE.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`color-swatch-item ${c.name === color ? 'active' : ''}`}
                      style={{ background: c.accent }}
                      title={c.name}
                      onClick={() => {
                        onEditColor(id, c.name);
                        setShowColorPicker(false);
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            <button className="remove-btn" onClick={() => onRemove(id)}>×</button>
          </div>
        )}
      </div>

      <div className="widget-content">
        <WidgetContent type={type} data={data} color={widgetColor} />
      </div>
    </div>
  );
};

export default Widget;