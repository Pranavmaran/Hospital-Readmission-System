import React from 'react';
import './PatientDetails.css';

const PatientDetails = ({ patient }) => {
  return (
    <div className="patient-details">
      <p><strong>Age:</strong> {patient.age}</p>
      <p><strong>MRN:</strong> {patient.mrn}</p>
      <p><strong>Diagnosis:</strong> {patient.diagnosis}</p>
      <p><strong>Insurance:</strong> {patient.insurance}</p>
      <p><strong>Contact:</strong> {patient.contact}</p>
    </div>
  );
};

export default PatientDetails;
