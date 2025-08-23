import React from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      <div className="section">
        <h3>Model Performance</h3>
        <div className="metrics-grid">
          <div className="metric-box">
            <span className="label">Prediction Accuracy</span>
            <span className="value">84.2%</span>
          </div>
          <div className="metric-box">
            <span className="label">Sensitivity</span>
            <span className="value">78.9%</span>
          </div>
          <div className="metric-box">
            <span className="label">Specificity</span>
            <span className="value">87.1%</span>
          </div>
        </div>
      </div>

      <div className="section">
        <h3>Cost Impact</h3>
        <div className="impact-box">
          <p><strong>Total Savings YTD:</strong> $349,600</p>
          <p><strong>Prevented Readmissions:</strong> 23 (This month)</p>
        </div>
      </div>

      <div className="section">
        <h3>Readmission Reduction</h3>
        <div className="reduction-box">
          <p><strong>Reduction Target:</strong> 15%</p>
          <p><strong>Current Reduction:</strong> 18.2%</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
