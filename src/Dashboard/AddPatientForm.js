import React, { useState } from 'react';
import '../styles/AddPatientForm.css';

const AddPatientForm = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    age: '',
    mrn: '',
    diagnosis: '',
    insurance: '',
    contact: ''
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h3>Add Patient Information</h3>
        <form onSubmit={handleSubmit}>
          <input name="age" placeholder="Age" onChange={handleChange} required />
          <input name="mrn" placeholder="MRN" onChange={handleChange} required />
          <input name="diagnosis" placeholder="Diagnosis" onChange={handleChange} required />
          <input name="insurance" placeholder="Insurance" onChange={handleChange} required />
          <input name="contact" placeholder="Contact" onChange={handleChange} required />
          <div className="form-actions">
            <button type="submit">Add Patient</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPatientForm;
