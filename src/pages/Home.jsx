import { useNavigate } from "react-router-dom";
import "./pages.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="modern-home">
      {/* ===== HERO SECTION ===== */}
      <section className="modern-hero">
        <div className="hero-background">
          <div className="hero-content">
            <div className="hero-badge">
              ✨ Welcome to the Future of Learning
            </div>
            <h1 className="modern-hero-title">
              Master New Skills with
              <span className="gradient-text"> Expert-Led Courses</span>
            </h1>
            <p className="modern-hero-text">
              Join thousands of learners advancing their careers through our comprehensive
              course platform. Learn at your own pace, track progress, and earn certificates.
            </p>
            <div className="modern-hero-buttons">
              <button
                className="modern-primary-btn"
                onClick={() => navigate("/student/login")}
              >
                🚀 Start Learning
              </button>
              <button
                className="modern-secondary-btn"
                onClick={() => navigate("/admin/login")}
              >
                👨‍💼 Admin Portal
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Students</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Courses</span>
              </div>
              <div className="stat">
                <span className="stat-number">95%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="modern-features">
        <div className="features-container">
          <div className="features-header">
            <h2 className="modern-features-title">Why Choose Our Platform?</h2>
            <p className="features-subtitle">Everything you need for successful online learning</p>
          </div>

          <div className="modern-feature-grid">
            <div className="modern-feature-card">
              <div className="feature-icon-modern">🎯</div>
              <h3>Personalized Learning</h3>
              <p>Tailored course recommendations based on your interests and career goals.</p>
            </div>

            <div className="modern-feature-card">
              <div className="feature-icon-modern">📊</div>
              <h3>Progress Tracking</h3>
              <p>Monitor your learning journey with detailed analytics and milestones.</p>
            </div>

            <div className="modern-feature-card">
              <div className="feature-icon-modern">🏆</div>
              <h3>Certificates</h3>
              <p>Earn industry-recognized certificates upon course completion.</p>
            </div>

            <div className="modern-feature-card">
              <div className="feature-icon-modern">👥</div>
              <h3>Expert Instructors</h3>
              <p>Learn from industry professionals and experienced educators.</p>
            </div>

            <div className="modern-feature-card">
              <div className="feature-icon-modern">⚡</div>
              <h3>Flexible Schedule</h3>
              <p>Study at your own pace with 24/7 access to course materials.</p>
            </div>

            <div className="modern-feature-card">
              <div className="feature-icon-modern">🔒</div>
              <h3>Secure Platform</h3>
              <p>Your data and progress are protected with enterprise-grade security.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="modern-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Course Platform</h3>
            <p>Empowering learners worldwide</p>
          </div>
          <div className="footer-links">
            <div className="footer-section">
              <h4>Platform</h4>
              <a href="#">Courses</a>
              <a href="#">Instructors</a>
              <a href="#">Certificates</a>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Contact Us</a>
              <a href="#">FAQ</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Course Planning Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
