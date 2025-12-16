import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./pages.css";

export default function MyCourses() {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [courses, setCourses] = useState([]);
  const studentName = localStorage.getItem("userName");

  useEffect(() => {
    // Fetch all courses
    api.get("/courses")
      .then(res => setCourses(res.data))
      .catch(err => console.error("COURSES ERROR:", err));

    // Fetch student enrollments
    if (studentName) {
      api.get(`/enrollments/status/${studentName}`)
        .then(res => {
          const approved = res.data.filter(enrollment => enrollment.status === "approved");
          setEnrolledCourses(approved);
        })
        .catch(err => console.error("ENROLLMENTS ERROR:", err));
    }
  }, [studentName]);

  const getCourseDetails = (courseId) => {
    return courses.find(course => course._id === courseId);
  };
  
  const isCompleted = (courseId) => {
    return localStorage.getItem(`course_completed_${courseId}`) === 'true';
  };
  
  const hasCertificate = (courseId) => {
    return localStorage.getItem(`certificate_downloaded_${courseId}`) === 'true';
  };

  // Mock progress data for demonstration
  const getProgress = (courseId) => {
    if (isCompleted(courseId)) {
      return { completed: 10, total: 10, percentage: 100 };
    }
    const progressData = {
      default: { completed: 0, total: 10, percentage: 0 },
      course1: { completed: 3, total: 8, percentage: 38 },
      course2: { completed: 6, total: 12, percentage: 50 }
    };
    return progressData[courseId] || progressData.default;
  };

  const totalCourses = enrolledCourses.length;
  const completedCourses = enrolledCourses.filter(enrollment => {
    const progress = getProgress(enrollment.courseId);
    return progress.percentage === 100;
  }).length;
  const inProgressCourses = totalCourses - completedCourses;

  return (
    <div className="my-courses-page">
      {/* HEADER SECTION */}
      <div className="my-courses-header">
        <div className="header-content">
          <h1 className="my-courses-title">My Learning Dashboard</h1>
          <p className="my-courses-subtitle">Track your progress and continue your educational journey</p>
        </div>
        
        {/* LEARNING STATS */}
        <div className="learning-stats">
          <div className="stat-item">
            <div className="stat-number">{totalCourses}</div>
            <div className="stat-label">Enrolled Courses</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{inProgressCourses}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{completedCourses}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="empty-state-enhanced">
          <div className="empty-illustration">
            <div className="empty-icon">📚</div>
            <div className="empty-books">📖📕📗</div>
          </div>
          <h3>Start Your Learning Adventure!</h3>
          <p>Discover amazing courses and begin your journey to mastery. Our expert-led courses will help you achieve your goals.</p>
          <div className="empty-actions">
            <Link to="/student/courses" className="browse-courses-btn">
              🎓 Explore Courses
            </Link>
          </div>
          <div className="empty-features">
            <div className="feature-item">
              <span className="feature-icon">✨</span>
              <span>Expert Instructors</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🏆</span>
              <span>Certificates</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <span>Progress Tracking</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="courses-content">
          {/* QUICK ACTIONS */}
          <div className="quick-actions">
            <Link to="/student/courses" className="action-card browse">
              <div className="action-icon">🔍</div>
              <div className="action-text">
                <h4>Browse More Courses</h4>
                <p>Discover new skills</p>
              </div>
            </Link>
            <div className="action-card achievement">
              <div className="action-icon">🏅</div>
              <div className="action-text">
                <h4>Achievements</h4>
                <p>{completedCourses} courses completed</p>
              </div>
            </div>
          </div>

          {/* COURSES GRID */}
          <div className="enhanced-course-grid">
            {enrolledCourses.map(enrollment => {
              const course = getCourseDetails(enrollment.courseId);
              const progress = getProgress(enrollment.courseId);
              const completed = isCompleted(enrollment.courseId);
              const certificateEarned = hasCertificate(enrollment.courseId);
              if (!course) return null;

              return (
                <div className={`enhanced-course-card ${completed ? 'course-completed' : ''}`} key={enrollment._id}>
                  <div className="course-image-wrapper">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="enhanced-course-img"
                      onError={(e) =>
                        (e.target.src = "https://via.placeholder.com/300x180?text=Course+Image")
                      }
                    />
                    <div className="course-overlay">
                      <div className="course-duration">🕰️ {progress.total} lessons</div>
                    </div>
                    {completed && (
                      <div className="completion-badge">
                        🏆 Completed
                      </div>
                    )}
                  </div>

                  <div className="enhanced-course-content">
                    <div className="course-header">
                      <h3 className="enhanced-course-title">{course.title}</h3>
                      <div className="course-level">📊 Beginner</div>
                    </div>
                    
                    <p className="enhanced-course-description">{course.description}</p>
                    
                    <div className="detailed-progress">
                      <div className="progress-header">
                        <span className="progress-label">Progress</span>
                        <span className="progress-percentage">{progress.percentage}%</span>
                      </div>
                      <div className="enhanced-progress-bar">
                        <div 
                          className="enhanced-progress-fill" 
                          style={{width: `${progress.percentage}%`}}
                        ></div>
                      </div>
                      <div className="progress-details">
                        <span>{progress.completed} of {progress.total} lessons completed</span>
                      </div>
                    </div>
                    
                    <div className="enhanced-course-actions">
                      <Link to={`/courses/${course._id}`} className="primary-action-btn">
                        {completed ? '📜 Review Course' :
                         progress.percentage === 0 ? '🚀 Start Course' : 
                         '▶️ Continue Learning'}
                      </Link>
                      {completed && certificateEarned && (
                        <Link to={`/certificate/${studentName}/${course._id}`} className="certificate-btn">
                          🏆 View Certificate
                        </Link>
                      )}
                      {completed && !certificateEarned && (
                        <div className="certificate-pending">
                          🏅 Certificate Available
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
