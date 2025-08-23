import React from 'react';
import './PatientList.css';

const PatientList = ({ patients, onSelect, onDelete }) => {
  return (
    <div className="patient-list">
      {patients.length === 0 ? (
        <p>No patients added yet.</p>
      ) : (
        <ul>
          {patients.map((patient, index) => (
            <li key={index} className="patient-item">
              <div
                className="patient-info"
                onClick={() => onSelect(patient)}
              >
                <strong>{patient.name}</strong> — MRN: {patient.mrn} — Diagnosis: {patient.diagnosis}
              </div>
              <button
                className="delete-btn"
                onClick={() => onDelete(patient.mrn)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PatientList;
