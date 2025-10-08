import React, { useState, useEffect } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function AddAppointment() {
  const [form, setForm] = useState({ patientId: "", date: "", time: "", notes: "" });
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await API.get("/patients");
        setPatients(res.data);
      } catch (err) {
        console.error("Failed to fetch patients:", err);
        setError("Failed to load patients. Please try again.");
      }
    };
    fetchPatients();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const doctor = JSON.parse(localStorage.getItem("doctor") || "{}");
    if (!doctor?.id) {
      alert("Doctor not logged in. Please log in again.");
      navigate("/login");
      return;
    }

    setLoading(true);
    try {
      await API.post("/appointments", {
        doctorId: doctor.id,
        ...form,
      });
      alert("✅ Appointment added successfully!");
      navigate("/appointments");
    } catch (err) {
      console.error("Failed to add appointment:", err.response?.data || err.message);
      setError(err.response?.data?.error || "Failed to add appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Appointment</h2>

      {error && <div className="error-message">❌ {error}</div>}

      <form onSubmit={handleSubmit}>
        <select
          name="patientId"
          value={form.patientId}
          onChange={handleChange}
          required
          disabled={loading}
        >
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
          disabled={loading}
        />

        <input
          name="time"
          type="time"
          value={form.time}
          onChange={handleChange}
          required
          disabled={loading}
        />

        <textarea
          name="notes"
          placeholder="Notes (optional)"
          value={form.notes}
          onChange={handleChange}
          disabled={loading}
        />

        <button type="submit" disabled={loading}>
          {loading ? "🔄 Adding..." : "➕ Add Appointment"}
        </button>
      </form>
    </div>
  );
}
