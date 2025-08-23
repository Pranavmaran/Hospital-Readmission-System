import React, { useState } from 'react';
import './DoctorDashboard.css';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import AddPatientForm from './AddPatientForm';
import PatientList from './PatientList';
import PatientDetails from './PatientDetails';

ChartJS.register(ArcElement, Tooltip, Legend);

const DoctorDashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Add new patient
  const handleAddPatient = (newPatient) => {
    setPatients([...patients, newPatient]);
    setShowForm(false);
  };

  // Delete patient by MRN
  const handleDeletePatient = (mrnToDelete) => {
    const updatedList = patients.filter(p => p.mrn !== mrnToDelete);
    setPatients(updatedList);
    if (selectedPatient?.mrn === mrnToDelete) {
      setSelectedPatient(null);
    }
  };

  const alerts = [
    { message: 'High-risk patient missed follow-up', patient: 'John Smith', time: '2 hours ago' },
    { message: 'Medication adherence check due', patient: 'Maria Garcia', time: '4 hours ago' },
    { message: 'Successful intervention completed', patient: 'Robert Johnson', time: '6 hours ago' },
  ];

  const riskData = {
    labels: ['High Risk', 'Medium Risk', 'Low Risk'],
    datasets: [
      {
        data: [34, 67, 55],
        backgroundColor: ['#dc3545', '#ffc107', '#28a745'],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="dashboard-container">
      <h2>Doctor Dashboard</h2>

      <div className="add-patient-section">
        <button className="add-patient-btn" onClick={() => setShowForm(true)}>+ Add Patient</button>
      </div>

      <div className="section">
        <h3>Recent Alerts</h3>
        <ul className="alerts-list">
          {alerts.map((alert, index) => (
            <li key={index}>
              <strong>{alert.message}</strong>
              <p>{alert.patient} – {alert.time}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h3>Readmission Rate</h3>
        <div className="readmission-box">
          <p><strong>Current Rate:</strong> 18%</p>
          <p><strong>Target:</strong> ≤ 15%</p>
        </div>
      </div>

      <div className="section">
        <h3>Risk Distribution</h3>
        <div className="chart-box">
          <Doughnut data={riskData} />
        </div>
      </div>

      <div className="section">
        <h3>Patient List</h3>
        <PatientList
          patients={patients}
          onSelect={setSelectedPatient}
          onDelete={handleDeletePatient}
        />
      </div>

      {selectedPatient && (
        <div className="section">
          <h3>Patient Details</h3>
          <PatientDetails patient={selectedPatient} />
        </div>
      )}

      {showForm && (
        <AddPatientForm
          onClose={() => setShowForm(false)}
          onSubmit={handleAddPatient}
        />
      )}
    </div>
  );
};

export default DoctorDashboard;
