import React, { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const doctor = JSON.parse(localStorage.getItem("doctor") || "{}");

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setIsLoading(true);
        setError(null);

        let res;

        // ✅ Prefer doctor-specific patients if available
       
          res = await API.get("/patients");
        

        setPatients(res.data || []);
      } catch (err) {
        console.error("❌ Failed to fetch patients:", err.response?.data || err.message);
        setError("Failed to load patients. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPatients();
  }, [doctor?.id]);

  if (isLoading) {
    return <div className="section">Loading patients...</div>;
  }

  if (error) {
    return <div className="section">Error: {error}</div>;
  }

  return (
    <div className="list-container">
      <h2>👥 Your Patients</h2>

      {patients.length === 0 ? (
        <p>No patients found. Would you like to add one?</p>
      ) : (
        <ul className="patient-list">
          {patients.map((p) => (
            <li key={p.id} className="patient-card">
              <div>
                <strong>{p.name}</strong> — {p.age} years old
                <br />
                Condition: {p.condition || "N/A"}
              </div>
            </li>
          ))}
        </ul>
      )}

      <Link to="/add-patient" className="add-btn">
        ➕ Add New Patient
      </Link>
    </div>
  );
}
