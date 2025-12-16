import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./pages.css";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/admin/login", {
        email,
        password,
      });

      if (res.data.role === "admin") {
        navigate("/admin/dashboard");
      }
    } catch (err) {
      setError("Invalid admin credentials");
    }
  };

  return (
    <div className="admin-auth-page">
      <div className="admin-auth-background">
        <div className="auth-container-modern">
          <div className="admin-auth-card">
            <div className="auth-header">
              <div className="admin-auth-icon">🛡️</div>
              <h1 className="admin-auth-title">Admin Portal</h1>
              <p className="admin-auth-subtitle">Secure access to management dashboard</p>
            </div>

            <form className="modern-auth-form" onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label">Admin Email</label>
                <input
                  type="email"
                  className="admin-auth-input"
                  placeholder="Enter admin email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="admin-auth-input"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && <div className="admin-error">{error}</div>}

              <button type="submit" className="admin-auth-btn">
                🔐 Access Dashboard
              </button>
            </form>

            <div className="admin-info">
              <p className="admin-credentials">
                📝 Demo: admin@gmail.com / admin123
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
