import React, { useState, useEffect } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ login_id: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // ✅ Auto-redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await API.post("/auth/login", {
        login_id: form.login_id,
        password: form.password,
      });
      
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("doctor", JSON.stringify(res.data.doctor));
      
      alert(`Welcome back, Dr. ${res.data.doctor.name}!`);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      setError(err.response?.data?.error || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h2>🏥 Medify</h2>
          <p>Doctor Login Portal</p>
        </div>
        
        {error && (
          <div className="error-message">
            ❌ {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Login ID</label>
            <input
              name="login_id"
              placeholder="Enter your login ID"
              value={form.login_id}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          
          <button type="submit" disabled={loading} className="login-btn">
            {loading ? "🔐 Verifying..." : "🚀 Login"}
          </button>
        </form>
        
        <div className="register-link">
          <p>Don't have an account?</p>
          <Link to="/register" className="register-btn">
            📝 Register as Doctor
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
