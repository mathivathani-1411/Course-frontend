import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./pages.css";

export default function Courses() {
  const navigate = useNavigate();
  const studentName = localStorage.getItem("userName");

  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  /* ================= LOAD COURSES ================= */
  useEffect(() => {
    api.get("/courses")
      .then(res => setCourses(res.data))
      .catch(err => console.error("COURSE ERROR:", err));
  }, []);

  /* ================= LOAD STUDENT ENROLLMENTS ================= */
  useEffect(() => {
    if (!studentName) return;

    api.get(`/enrollments/status/${studentName}`)
      .then(res => setEnrollments(res.data))
      .catch(err => console.error("STATUS ERROR:", err));
  }, [studentName]);

  /* ================= ENROLL ================= */
  const enrollCourse = async (course) => {
    if (!studentName) {
      alert("Please login first");
      navigate("/student/login");
      return;
    }

    try {
      await api.post("/enrollments/enroll", {
        studentName,
        courseId: course._id,
        courseTitle: course.title
      });

      alert("Enrollment request sent to Admin");

      const res = await api.get(`/enrollments/status/${studentName}`);
      setEnrollments(res.data);

    } catch (err) {
      alert(err.response?.data?.msg || "Already requested");
    }
  };

  /* ================= GET STATUS (FIXED) ================= */
  const getStatus = (courseId) =>
    enrollments.find(
      e => e.courseId === courseId || e.courseId?._id === courseId
    )?.status;
    
  /* ================= CHECK COMPLETION STATUS ================= */
  const isCompleted = (courseId) => {
    return localStorage.getItem(`course_completed_${courseId}`) === 'true';
  };
  
  const hasCertificate = (courseId) => {
    return localStorage.getItem(`certificate_downloaded_${courseId}`) === 'true';
  };

  return (
    <div className="courses-page">
      <div className="courses-header">
        <h1 className="courses-title">Discover Courses</h1>
        <p className="courses-subtitle">Expand your knowledge with our curated selection</p>
      </div>

      <div className="modern-course-grid">
        {courses.map(course => {
          const status = getStatus(course._id);
          const completed = isCompleted(course._id);
          const certificateEarned = hasCertificate(course._id);

          return (
            <div className={`modern-course-card ${completed ? 'completed' : ''}`} key={course._id}>
              <div className="course-image-container">
                <img
                  src={course.image}
                  alt={course.title}
                  className="modern-course-img"
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/300x180?text=Course+Image")
                  }
                />
                {completed ? (
                  <div className="course-status-badge completed">
                    🏆 COMPLETED
                  </div>
                ) : status && (
                  <div className={`course-status-badge ${status}`}>
                    {status.toUpperCase()}
                  </div>
                )}
              </div>

              <div className="course-content">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">{course.description}</p>
                
                <div className="course-actions">
                  {completed ? (
                    <>
                      <div className="completion-info">
                        <span className="completion-badge">✅ Course Completed</span>
                        {certificateEarned && (
                          <span className="certificate-badge">🏆 Certificate Earned</span>
                        )}
                      </div>
                      <div className="completed-actions">
                        <Link to={`/courses/${course._id}`} className="review-course-btn">
                          📖 Review Course
                        </Link>
                        {certificateEarned && (
                          <Link 
                            to={`/certificate/${localStorage.getItem("userName")}/${course._id}`} 
                            className="view-certificate-btn"
                          >
                            🏆 View Certificate
                          </Link>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <button
                        className={`modern-enroll-btn ${status || 'available'}`}
                        onClick={() => enrollCourse(course)}
                        disabled={status === "pending" || status === "approved"}
                      >
                        {status === "approved" ? "✓ Enrolled" : 
                         status === "pending" ? "⏳ Pending" : 
                         "🎓 Enroll Now"}
                      </button>

                      {status === "approved" && (
                        <Link to={`/courses/${course._id}`} className="view-course-btn">
                          📚 Start Learning
                        </Link>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
