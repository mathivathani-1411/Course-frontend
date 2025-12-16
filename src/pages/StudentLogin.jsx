import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./pages.css";

export default function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/student/login", {
        email,
        password,
      });

      // Store student name in localStorage for enrollment
      localStorage.setItem("userName", res.data.student.name);
      localStorage.setItem("userEmail", res.data.student.email);

      alert(res.data.msg);

      // ✅ AFTER LOGIN → GO TO COURSES
      navigate("/student/courses");

    } catch (err) {
      if (err.response && err.response.status === 401) {
        setError("New user? Please register first.");
      } else {
        setError("Server error. Try again.");
      }
    }
  };

  return (
    <div className="modern-auth-page">
      <div className="auth-background">
        <div className="auth-container-modern">
          <div className="auth-card-modern">
            <div className="auth-header">
              <div className="auth-icon">🎓</div>
              <h1 className="auth-title-modern">Welcome Back</h1>
              <p className="auth-subtitle">Sign in to continue your learning journey</p>
            </div>

            <form className="modern-auth-form" onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="modern-auth-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="modern-auth-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && <div className="modern-error">{error}</div>}

              <button type="submit" className="modern-auth-btn">
                🚀 Sign In
              </button>
            </form>

            <div className="auth-footer">
              <p className="auth-switch">
                New to our platform?{" "}
                <span 
                  className="auth-link-modern"
                  onClick={() => navigate("/student/register")}
                >
                  Create Account
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
