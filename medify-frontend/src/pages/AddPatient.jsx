import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function AddPatient() {
  const [form, setForm] = useState({ name: "", age: "", condition: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const doctor = JSON.parse(localStorage.getItem("doctor") || "{}");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!doctor?.id) {
      alert("Doctor not logged in. Please log in again.");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...form,
        doctor_id: doctor.id, // ✅ attach doctor_id automatically
      };

      await API.post("/patients", payload);

      alert("✅ Patient added successfully!");
      navigate("/patients");
    } catch (err) {
      console.error("❌ Failed to add patient:", err.response?.data || err.message);
      alert(err.response?.data?.error || "Failed to add patient. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>👤 Add New Patient</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Patient Name"
          value={form.name}
          onChange={handleChange}
          required
          disabled={loading}
        />
        <input
          name="age"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
          disabled={loading}
        />
        <input
          name="condition"
          placeholder="Condition"
          value={form.condition}
          onChange={handleChange}
          required
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? "⏳ Adding..." : "➕ Add Patient"}
        </button>
      </form>
    </div>
  );
}
