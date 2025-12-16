import "./pages.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function EditProfile() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    setName(localStorage.getItem("userName") || "");
    setEmail(localStorage.getItem("userEmail") || "");
    setBio(localStorage.getItem("userBio") || "Learning new skills every day 🚀");
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userBio", bio);
    alert("✅ Profile updated successfully!");
    navigate("/student/profile");
  };

  return (
    <div className="profile-page">
      <div className="big-card">
        
        {/* HEADER */}
        <div className="edit-header">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="User"
            className="profile-img-small"
          />
          <h1 className="edit-title">Edit Profile</h1>
          <p className="edit-subtitle">Update your personal information</p>
        </div>

        {/* FORM */}
        <form className="edit-form" onSubmit={handleSave}>
          
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea
              className="form-textarea"
              rows="4"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us about yourself..."
            />
          </div>

          {/* BUTTONS */}
          <div className="form-buttons">
            <button type="submit" className="profile-btn primary">
              💾 Save Changes
            </button>
            <button
              type="button"
              className="profile-btn secondary"
              onClick={() => navigate("/student/profile")}
            >
              ← Back to Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
