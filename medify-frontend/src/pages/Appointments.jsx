import React, { useEffect, useState } from "react";
import API from "../api";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const doctor = JSON.parse(localStorage.getItem("doctor") || "{}");
        if (!doctor?.id) {
          setError("Doctor not logged in. Please log in again.");
          setIsLoading(false);
          return;
        }

        const res = await API.get(`/appointments`);
        setAppointments(res.data);
      } catch (err) {
        console.error("Failed to fetch appointments:", err);
        setError("Failed to load appointments. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  if (isLoading) {
    return <div className="section">Loading appointments...</div>;
  }

  if (error) {
    return <div className="section">Error: {error}</div>;
  }

  return (
    <div className="list-container">
      <h2>Your Appointments</h2>
      {appointments.length === 0 ? (
        <p>You have no appointments scheduled.</p>
      ) : (
        <ul>
          {appointments.map((a) => (
            <li key={a.id} className="patient-card">
              <strong>Patient:</strong> {a.Patient?.name || "Unknown"} <br />
              <strong>Date:</strong> {a.date} <br />
              <strong>Time:</strong> {a.time}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
