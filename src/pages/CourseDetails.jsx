import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./pages.css";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const studentName = localStorage.getItem("userName");

  const [course, setCourse] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  /* ================= LOAD COURSE ================= */
  useEffect(() => {
    api.get(`/courses/${id}`)
      .then(res => {
        setCourse(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Course load error:", err);
        setLoading(false);
      });
  }, [id]);

  /* ================= LOAD ENROLLMENT STATUS ================= */
  useEffect(() => {
    if (!studentName) return;

    api.get(`/enrollments/status/${studentName}`)
      .then(res => {
        const enrollment = res.data.find(
          e => String(e.courseId) === String(id)
        );
        setStatus(enrollment?.status || "");
      })
      .catch(err => {
        console.error("Status error:", err);
        setStatus("");
      });
  }, [studentName, id]);

  if (loading) return <p className="page">Loading course...</p>;
  if (!course) return <p className="page">Course not found</p>;

  return (
    <div className="modern-course-details">
      {/* HERO SECTION */}
      <div className="course-hero-modern">
        <div className="hero-background">
          <div className="hero-container">
            <div className="hero-content">
              <div className="course-image-section">
                <img
                  src={course.image}
                  alt={course.title}
                  className="hero-course-image"
                  onError={(e) =>
                    (e.target.src = "https://via.placeholder.com/500x300?text=Course+Image")
                  }
                />
                <div className="course-badge">
                  <span className="badge-icon">🏆</span>
                  <span>Certificate Included</span>
                </div>
              </div>
              
              <div className="course-info-section">
                <div className="course-meta">
                  <span className="course-category">📚 Programming</span>
                  <span className="course-level">📊 Beginner</span>
                </div>
                
                <h1 className="hero-title">{course.title}</h1>
                <p className="hero-description">{course.description}</p>
                
                <div className="course-stats">
                  <div className="stat-item">
                    <span className="stat-icon">🕰️</span>
                    <span className="stat-text">8 hours</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-icon">📹</span>
                    <span className="stat-text">12 lessons</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-icon">👥</span>
                    <span className="stat-text">1,234 students</span>
                  </div>
                </div>
                
                {status === "pending" && (
                  <div className="status-alert pending">
                    <span className="alert-icon">⏳</span>
                    <span>Enrollment pending approval - You can preview the course</span>
                  </div>
                )}
                
                <div className="hero-actions">
                  <button
                    className="start-course-btn"
                    onClick={() => navigate(`/courses/${id}/player`)}
                  >
                    <span className="btn-icon">▶️</span>
                    <span>Start Learning</span>
                  </button>
                  <button className="preview-btn">
                    <span className="btn-icon">👁️</span>
                    <span>Preview</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COURSE CONTENT */}
      <div className="course-content-modern">
        <div className="content-container">
          <div className="content-main">
            {/* WHAT YOU'LL LEARN */}
            <section className="learning-section">
              <h2 className="section-title">🎯 What You'll Learn</h2>
              <div className="learning-grid">
                <div className="learning-item">
                  <span className="learning-icon">✓</span>
                  <span>Master fundamental programming concepts</span>
                </div>
                <div className="learning-item">
                  <span className="learning-icon">✓</span>
                  <span>Build real-world projects from scratch</span>
                </div>
                <div className="learning-item">
                  <span className="learning-icon">✓</span>
                  <span>Industry best practices and patterns</span>
                </div>
                <div className="learning-item">
                  <span className="learning-icon">✓</span>
                  <span>Problem-solving and debugging skills</span>
                </div>
                <div className="learning-item">
                  <span className="learning-icon">✓</span>
                  <span>Portfolio-ready projects</span>
                </div>
                <div className="learning-item">
                  <span className="learning-icon">✓</span>
                  <span>Certificate of completion</span>
                </div>
              </div>
            </section>

            {/* COURSE CURRICULUM */}
            <section className="curriculum-section">
              <h2 className="section-title">📚 Course Curriculum</h2>
              <div className="curriculum-list">
                <div className="curriculum-item">
                  <div className="lesson-header">
                    <span className="lesson-number">01</span>
                    <span className="lesson-title">Introduction & Setup</span>
                    <span className="lesson-duration">45 min</span>
                  </div>
                </div>
                <div className="curriculum-item">
                  <div className="lesson-header">
                    <span className="lesson-number">02</span>
                    <span className="lesson-title">Core Concepts</span>
                    <span className="lesson-duration">60 min</span>
                  </div>
                </div>
                <div className="curriculum-item">
                  <div className="lesson-header">
                    <span className="lesson-number">03</span>
                    <span className="lesson-title">Hands-on Practice</span>
                    <span className="lesson-duration">90 min</span>
                  </div>
                </div>
                <div className="curriculum-item">
                  <div className="lesson-header">
                    <span className="lesson-number">04</span>
                    <span className="lesson-title">Final Project & Quiz</span>
                    <span className="lesson-duration">120 min</span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* SIDEBAR */}
          <div className="content-sidebar">
            <div className="instructor-card">
              <h3>👨‍🏫 Instructor</h3>
              <div className="instructor-info">
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png" 
                  alt="Instructor" 
                  className="instructor-avatar"
                />
                <div>
                  <h4>John Smith</h4>
                  <p>Senior Developer</p>
                  <p className="instructor-stats">⭐ 4.8 rating • 10k+ students</p>
                </div>
              </div>
            </div>

            <div className="features-card">
              <h3>🎆 Course Features</h3>
              <div className="feature-list">
                <div className="feature-item">
                  <span className="feature-icon">📱</span>
                  <span>Mobile friendly</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">♾️</span>
                  <span>Lifetime access</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🏆</span>
                  <span>Certificate included</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">💬</span>
                  <span>Q&A support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
