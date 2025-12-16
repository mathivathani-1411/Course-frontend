import "./Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const name = localStorage.getItem("userName") || "Student";
    setUserName(name);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/student/login");
  };

  return (
    <header className="modern-navbar">
      <div className="navbar-container">
        {/* BRAND SECTION */}
        <div className="navbar-brand">
          <div className="brand-icon">🎓</div>
          <h2 className="brand-title">EduPlatform</h2>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="navbar-nav">
          <NavLink 
            to="/student/courses" 
            className={({ isActive }) => 
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon">📚</span>
            <span className="nav-text">Courses</span>
          </NavLink>

          <NavLink 
            to="/student/my-courses" 
            className={({ isActive }) => 
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon">🎓</span>
            <span className="nav-text">My Learning</span>
          </NavLink>

          <NavLink 
            to="/student/profile" 
            className={({ isActive }) => 
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon">👤</span>
            <span className="nav-text">Profile</span>
          </NavLink>
        </nav>

        {/* USER SECTION */}
        <div className="navbar-user">
          <div 
            className="user-profile"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <img 
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png" 
              alt="User" 
              className="user-avatar"
            />
            <div className="user-info">
              <span className="user-name">{userName}</span>
              <span className="user-role">Student</span>
            </div>
            <div className="dropdown-arrow">
              {showDropdown ? '▲' : '▼'}
            </div>
          </div>

          {/* DROPDOWN MENU */}
          {showDropdown && (
            <div className="user-dropdown">
              <NavLink 
                to="/student/profile" 
                className="dropdown-item"
                onClick={() => setShowDropdown(false)}
              >
                <span className="dropdown-icon">⚙️</span>
                <span>Settings</span>
              </NavLink>
              <NavLink 
                to="/student/edit-profile" 
                className="dropdown-item"
                onClick={() => setShowDropdown(false)}
              >
                <span className="dropdown-icon">✏️</span>
                <span>Edit Profile</span>
              </NavLink>
              <div className="dropdown-divider"></div>
              <button 
                className="dropdown-item logout"
                onClick={handleLogout}
              >
                <span className="dropdown-icon">🚪</span>
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
