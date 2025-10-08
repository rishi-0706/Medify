import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const doctorData = localStorage.getItem('doctor');
  const doctor = doctorData ? JSON.parse(doctorData) : null;
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('doctor');
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-nav">
        <div className="sidebar-brand">
          <h2>🏥 Medify</h2>
        </div>
        
        {doctor && (
          <div className="doctor-info">
            <div className="doctor-avatar">
              {doctor.name.charAt(0).toUpperCase()}
            </div>
            <p>Dr. {doctor.name}</p>
            <small>{doctor.specialization}</small>
          </div>
        )}
        
        <nav className="sidebar-menu">
          <ul>
            <li><Link to="/dashboard">📊 Dashboard</Link></li>
            <li><Link to="/patients">👥 Patients</Link></li>
            <li><Link to="/appointments">📅 Appointments</Link></li>
            {doctor?.role === 'admin' && (
              <li><Link to="/manage-doctors">⚙️ Manage Doctors</Link></li>
            )}
          </ul>
        </nav>
      </div>
      
      <div className="sidebar-bottom">
        <button onClick={handleLogout} className="logout-btn">
          🚪 Logout
        </button>
      </div>
    </div>
  );
}