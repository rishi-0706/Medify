// Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import PrescriptionGenerator from "../components/PrescriptionGenerator";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    upcomingAppointments: 0,
    todayAppointments: 0,
    totalAppointments: 0
  });
  const [recentPatients, setRecentPatients] = useState([]);
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const doctor = JSON.parse(localStorage.getItem('doctor') || '{}');

  useEffect(() => {
    if (doctor?.id) {
      fetchDashboardData();
    }
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const doctorId = doctor?.id;

      // Fetch all required data in parallel
      const [patientsRes, appointmentsRes] = await Promise.all([
        API.get('/patients'),
        API.get(`/appointments/doctor/${doctorId}`)
      ]);

      const patients = patientsRes.data || [];
      const appointments = appointmentsRes.data || [];

      // Format dates properly
      const today = new Date().toISOString().split('T')[0];

      const todayAppts = appointments.filter(
        (apt) => apt.date === today
      );

      const upcomingAppts = appointments.filter(
        (apt) => new Date(apt.date) >= new Date()
      );

      // Update statistics
      setStats({
        totalPatients: patients.length,
        upcomingAppointments: upcomingAppts.length,
        todayAppointments: todayAppts.length,
        totalAppointments: appointments.length
      });

      // Recent 5 patients
      setRecentPatients([...patients].slice(-5).reverse());
      setTodayAppointments(todayAppts);

    } catch (error) {
      console.error('❌ Failed to fetch dashboard data:', error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        {doctor.name && <h3>Welcome back, Dr. {doctor.name}!</h3>}
      </header>

      {/* Summary Cards */}
      <section className="summary-widgets">
        <div className="widget-card">
          <h3>📊 Total Patients</h3>
          <p>{stats.totalPatients}</p>
        </div>
        <div className="widget-card">
          <h3>📅 Today's Appointments</h3>
          <p>{stats.todayAppointments}</p>
        </div>
        <div className="widget-card">
          <h3>🔜 Upcoming Appointments</h3>
          <p>{stats.upcomingAppointments}</p>
        </div>
        <div className="widget-card">
          <h3>📋 Total Appointments</h3>
          <p>{stats.totalAppointments}</p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="section">
        <h2>⚡ Quick Actions</h2>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <Link to="/add-patient"><button>👤 Add New Patient</button></Link>
          <Link to="/add-appointment"><button>📅 Schedule Appointment</button></Link>
          <Link to="/patients"><button>📋 View All Patients</button></Link>
          <Link to="/appointments"><button>🗓️ View All Appointments</button></Link>
        </div>
      </section>

      {/* Today's Appointments */}
      {todayAppointments.length > 0 && (
        <section className="section">
          <h2>📅 Today's Appointments</h2>
          <ul className="patient-list">
            {todayAppointments.map((apt) => (
              <li key={apt.id} className="patient-card">
                <div>
                  <strong>{apt.Patient?.name || 'Unknown Patient'}</strong>
                  <br />
                  Time: {apt.time}
                  {apt.notes && <div><em>Notes: {apt.notes}</em></div>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Recent Patients */}
      {recentPatients.length > 0 && (
        <section className="section">
          <h2>👥 Recent Patients</h2>
          <ul className="patient-list">
            {recentPatients.slice(0, 3).map((patient) => (
              <li key={patient.id} className="patient-card">
                <div>
                  <strong>{patient.name}</strong>
                  <br />
                  Age: {patient.age} • Condition: {patient.condition}
                </div>
              </li>
            ))}
          </ul>
          {recentPatients.length > 3 && (
            <div style={{ textAlign: 'center', marginTop: '15px' }}>
              <Link to="/patients">View All Patients →</Link>
            </div>
          )}
        </section>
      )}

      {/* Prescription Generator */}
      <PrescriptionGenerator />
    </div>
  );
}
