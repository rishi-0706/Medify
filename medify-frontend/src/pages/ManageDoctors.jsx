import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data);
      setIsLoading(false);
    } catch (err) {
      console.error("Failed to fetch doctors:", err);
      setError("Failed to load doctors. Admin privileges may be required.");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      try {
        await API.delete(`/doctors/${id}`);
        alert("Doctor deleted successfully!");
        fetchDoctors(); // Refresh the list
      } catch (err) {
        console.error("Failed to delete doctor:", err.response?.data || err.message);
        alert("Failed to delete doctor. Admin privileges required.");
      }
    }
  };

  if (isLoading) {
    return <div className="section">Loading doctors...</div>;
  }

  if (error) {
    return <div className="section">Error: {error}</div>;
  }

  return (
    <div className="list-container">
      <h2>Manage Doctors</h2>
      {doctors.length === 0 ? (
        <p>No other doctors found.</p>
      ) : (
        <ul className="patient-list">
          {doctors.map((d) => (
            <li key={d.id} className="patient-card">
              {d.name} ({d.login_id}) - {d.specialization}
              {d.role !== "admin" && (
                <button onClick={() => handleDelete(d.id)}>Delete</button>
              )}
            </li>
          ))}
        </ul>
      )}
      <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    </div>
  );
}