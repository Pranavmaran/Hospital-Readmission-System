import React from 'react';
import './CareCoordination.css';

const CareCoordination = () => {
  return (
    <div className="care-container">
      <h2>Care Coordination Workflows</h2>

      <div className="workflow-section">
        <h3>Follow-up Calls</h3>
        <div className="workflow-grid">
          <div className="workflow-box scheduled">
            <span className="label">Scheduled Today</span>
            <span className="value">12</span>
          </div>
          <div className="workflow-box completed">
            <span className="label">Completed</span>
            <span className="value">8</span>
          </div>
          <div className="workflow-box pending">
            <span className="label">Pending</span>
            <span className="value">4</span>
          </div>
        </div>
      </div>

      <div className="workflow-section">
        <h3>Home Monitoring</h3>
        <div className="workflow-grid">
          <div className="workflow-box active">
            <span className="label">Active Patients</span>
            <span className="value">28</span>
          </div>
          <div className="workflow-box alerts">
            <span className="label">Alerts This Week</span>
            <span className="value">3</span>
          </div>
          <div className="workflow-box compliance">
            <span className="label">Compliance Rate</span>
            <span className="value">92%</span>
          </div>
        </div>
      </div>

      <div className="workflow-section">
        <h3>Appointments</h3>
        <div className="workflow-grid">
          <div className="workflow-box scheduled">
            <span className="label">Scheduled</span>
            <span className="value">45</span>
          </div>
          <div className="workflow-box no-show">
            <span className="label">No-shows</span>
            <span className="value">2</span>
          </div>
          <div className="workflow-box rescheduled">
            <span className="label">Rescheduled</span>
            <span className="value">6</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareCoordination;
