import React from 'react';

const DashboardBanner = ({ dashboardName, uploadedFile, onChangeFile }) => (
  <div className="banner">
    <b>Dashboard:</b> {dashboardName}
    <span className="file-badge">{uploadedFile ? `📎 ${uploadedFile.name}` : 'No file'}</span>
    <a href="#" onClick={onChangeFile}>Change</a>
  </div>
);

export default DashboardBanner;