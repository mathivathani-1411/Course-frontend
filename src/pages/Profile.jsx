import "./pages.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Profile() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState("");

  useEffect(() => {
    const storedName = localStorage.getItem("userName") || "Student";
    const storedEmail = localStorage.getItem("userEmail") || "Not Available";

    let storedJoinDate = localStorage.getItem("joinDate");
    if (!storedJoinDate) {
      storedJoinDate = new Date().toLocaleDateString();
      localStorage.setItem("joinDate", storedJoinDate);
    }

    setName(storedName);
    setEmail(storedEmail);
    setJoined(storedJoinDate);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/student/login");
  };

  return (
    <div className="page profile-page">
      <div className="profile-card big-card">

        {/* PROFILE IMAGE */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="User"
          className="profile-img"
        />

        {/* USER INFO */}
        <h2 className="profile-name">{name}</h2>
        <p className="profile-email">{email}</p>

        <div className="profile-info-box">
          <p><strong>Joined:</strong> {joined}</p>
          <p><strong>Role:</strong> Student</p>
          <p><strong>Bio:</strong> Learning new skills every day 🚀</p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="profile-btn-row">

          <button
            className="profile-btn primary"
            onClick={() => navigate("/student/my-courses")}
          >
            🎓 My Courses
          </button>

          <button
            className="profile-btn secondary"
            onClick={() => navigate("/student/edit-profile")}
          >
            ✏️ Edit Profile
          </button>

          <button
            className="profile-btn danger"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>
      </div>
    </div>
  );
}
