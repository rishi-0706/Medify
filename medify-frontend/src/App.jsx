import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AppLayout from './components/AppLayout';
import PrivateRoute from "./components/PrivateRoute";
import Patients from "./pages/Patients";
import AddPatient from "./pages/AddPatient"; 
import Appointments from "./pages/Appointments"; 
import AddAppointment from "./pages/AddAppointment";
import ManageDoctors from "./pages/ManageDoctors";

import './App.css'; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to dashboard if logged in, otherwise to login */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/add-patient" element={<AddPatient />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/add-appointment" element={<AddAppointment />} />
            <Route path="/manage-doctors" element={<ManageDoctors />} />
            
          </Route>
        </Route>

        {/* 404 Page */}
        <Route path="*" element={
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h1>404 - Page Not Found</h1>
            <p>The page you're looking for doesn't exist.</p>
            <a href="/dashboard">Go to Dashboard</a>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;