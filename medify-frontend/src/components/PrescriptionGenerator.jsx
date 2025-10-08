import React, { useState, useEffect } from "react";
import API from "../api";

export default function PrescriptionGenerator() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ patientId: "", symptoms: "" });
  const [prescription, setPrescription] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await API.get("/patients");
      setPatients(res.data || []);
    } catch (err) {
      console.error("Failed to fetch patients:", err);
      setError("Failed to load patients");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.patientId || !form.symptoms.trim()) {
      setError("Please select a patient and enter symptoms");
      return;
    }

    setIsLoading(true);
    setError(null);
    setPrescription(null);

    try {
      const symptomsArray = form.symptoms
        .split(",")
        .map(s => s.trim())
        .filter(s => s.length > 0);

      const requestData = {
        patientId: parseInt(form.patientId),
        symptoms: symptomsArray
      };

      const res = await API.post("/prescriptions", requestData);
      
      // Get patient name from the selected patient
      const selectedPatient = patients.find(p => p.id === parseInt(form.patientId));
      
      // Structure the prescription data with patient name
      const prescriptionData = {
        ...res.data.prescription,
        patientName: selectedPatient?.name || "Patient"
      };
      
      setPrescription(prescriptionData);
      alert("Prescription generated successfully!");
      
    } catch (err) {
      console.error("Failed to generate prescription:", err);
      const errorMessage = err.response?.data?.error || 
                          err.response?.data?.message || 
                          "Failed to generate prescription. Please try again.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const clearForm = () => {
    setForm({ patientId: "", symptoms: "" });
    setPrescription(null);
    setError(null);
  };

  return (
    <div className="prescription-section">
      <div className="prescription-header">
        <h2>Prescription Generator</h2>
        <p className="prescription-subtitle">Generate AI-powered prescriptions based on symptoms</p>
      </div>
      
      <form onSubmit={handleSubmit} className="prescription-form">
        <div className="prescription-form-group">
          <label htmlFor="patientId">Select Patient:</label>
          <select
            id="patientId"
            name="patientId"
            value={form.patientId}
            onChange={handleChange}
            required
            disabled={isLoading}
            className="prescription-select"
          >
            <option value="">-- Choose a patient --</option>
            {patients.map(patient => (
              <option key={patient.id} value={patient.id}>
                {patient.name} (Age: {patient.age})
              </option>
            ))}
          </select>
        </div>

        <div className="prescription-form-group">
          <label htmlFor="symptoms">Symptoms (comma-separated):</label>
          <textarea
            id="symptoms"
            name="symptoms"
            placeholder="Enter symptoms separated by commas (e.g., fever, cough, headache)"
            value={form.symptoms}
            onChange={handleChange}
            rows="3"
            required
            disabled={isLoading}
            className="prescription-textarea"
          />
        </div>

        {error && (
          <div className="prescription-error">
            {error}
          </div>
        )}

        <div className="prescription-actions">
          <button 
            type="submit" 
            disabled={isLoading}
            className="prescription-generate-btn"
          >
            {isLoading ? "Generating..." : "Generate Prescription"}
          </button>
          <button 
            type="button" 
            onClick={clearForm}
            className="prescription-clear-btn"
            disabled={isLoading}
          >
            Clear
          </button>
        </div>
      </form>

      {prescription && (
        <div className="prescription-output">
          <div className="prescription-output-header">
            <h3>Prescription for {prescription.patientName}</h3>
            <span className="prescription-date">
              {new Date(prescription.createdAt || Date.now()).toLocaleDateString()}
            </span>
          </div>
          
          <div className="prescription-details">
            <div className="prescription-item">
              <strong className="prescription-label">Symptoms:</strong>
              <div className="symptoms-list">
                {prescription.symptoms.map((symptom, index) => (
                  <span key={index} className="symptom-tag">{symptom}</span>
                ))}
              </div>
            </div>
            
            <div className="prescription-item">
              <strong className="prescription-label">Recommended Medicines:</strong>
              <div className="medicines-list">
                {prescription.medicines.map((medicine, index) => (
                  <div key={index} className="medicine-item">
                    {index + 1}. {medicine}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="prescription-footer">
            <small>Prescription ID: {prescription.id} | Generated on {new Date(prescription.createdAt || Date.now()).toLocaleString()}</small>
          </div>
        </div>
      )}
    </div>
  );
}