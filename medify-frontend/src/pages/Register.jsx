import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "",
    login_id: "",
    password: "",
    confirmPassword: "",
    specialization: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Password confirmation check
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await API.post("/auth/register", {
        name: form.name,
        login_id: form.login_id,
        password: form.password,
        specialization: form.specialization,
      });

      alert("Registration successful! Please log in.");
      navigate("/login");
    } catch (err) {
      console.error("Registration error:", err.response?.data || err.message);

      if (err.response?.status === 409 || err.response?.data?.error?.includes("exists")) {
        setError("Login ID already exists. Please choose a different one.");
      } else {
        setError(err.response?.data?.error || "Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-header">
          <h2>🏥 Medify</h2>
          <p>Doctor Registration</p>
        </div>

        {error && (
          <div className="error-message">❌ {error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Dr. John Doe"
              value={form.name}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Login ID</label>
            <input
              type="text"
              name="login_id"
              placeholder="Choose a unique login ID"
              value={form.login_id}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a strong password"
              value={form.password}
              onChange={handleChange}
              required
              minLength="6"
              disabled={loading}
            />
            <small>Password must be at least 6 characters</small>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Re-enter your password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Specialization</label>
            <input
              type="text"
              name="specialization"
              placeholder="e.g., Cardiologist, Pediatrician"
              value={form.specialization}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" disabled={loading} className="register-btn">
            {loading ? "⏳ Registering..." : "📝 Register"}
          </button>
        </form>

        <div className="login-link">
          <p>Already have an account?</p>
          <Link to="/login" className="login-link-btn">
            🚀 Login Here
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
