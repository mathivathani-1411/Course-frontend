import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./pages.css";

export default function StudentSignup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault(); // 🔥 VERY IMPORTANT

    console.log("Register clicked"); // 🔥 DEBUG
    console.log({ name, email, password });

    try {
      const res = await api.post("/student/register", {
        name,
        email,
        password,
      });

      alert(res.data.msg); // 🔥 YOU MUST SEE THIS
      navigate("/student/login"); // go to login after register

    } catch (err) {
      console.error("REGISTER ERROR:", err);
      alert(err.response?.data?.msg || "Server error");
    }
  };

  return (
    <div className="modern-auth-page">
      <div className="auth-background">
        <div className="auth-container-modern">
          <div className="auth-card-modern">
            <div className="auth-header">
              <div className="auth-icon">🎆</div>
              <h1 className="auth-title-modern">Join Our Community</h1>
              <p className="auth-subtitle">Create your account and start learning today</p>
            </div>

            <form className="modern-auth-form" onSubmit={register}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="modern-auth-input"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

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
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="modern-auth-btn">
                ✨ Create Account
              </button>
            </form>

            <div className="auth-footer">
              <p className="auth-switch">
                Already have an account?{" "}
                <span 
                  className="auth-link-modern"
                  onClick={() => navigate("/student/login")}
                >
                  Sign In
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
