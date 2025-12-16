import { useParams } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import html2canvas from "html2canvas";
import api from "../services/api";
import "./pages.css";

export default function Certificate() {
  const { name, courseId } = useParams();
  const [course, setCourse] = useState(null);
  const certificateRef = useRef();

  useEffect(() => {
    api.get(`/courses/${courseId}`)
      .then(res => setCourse(res.data))
      .catch(err => console.error("CERTIFICATE ERROR:", err));
  }, [courseId]);

  if (!course) {
    return (
      <div className="certificate-loading">
        Loading certificate...
      </div>
    );
  }

  const today = new Date().toLocaleDateString();

  const downloadCertificate = async () => {
    try {
      const canvas = await html2canvas(certificateRef.current);
      const link = document.createElement('a');
      link.download = `${name}_${course.title}_Certificate.png`;
      link.href = canvas.toDataURL();
      link.click();
      
      // Mark course as completed when certificate is downloaded
      localStorage.setItem(`course_completed_${courseId}`, 'true');
      localStorage.setItem(`certificate_downloaded_${courseId}`, 'true');
      
      alert('🎉 Certificate downloaded! Course marked as completed.');
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    }
  };

  return (
    <div className="modern-certificate-page">
      {/* CERTIFICATE HEADER */}
      <div className="certificate-header">
        <h1 className="page-title">🏆 Your Achievement</h1>
        <p className="page-subtitle">Congratulations on completing the course!</p>
      </div>

      {/* CERTIFICATE CONTAINER */}
      <div className="certificate-container">
        <div className="certificate-modern" ref={certificateRef}>
          {/* CERTIFICATE BORDER */}
          <div className="certificate-border">
            <div className="border-corner top-left"></div>
            <div className="border-corner top-right"></div>
            <div className="border-corner bottom-left"></div>
            <div className="border-corner bottom-right"></div>
          </div>

          {/* CERTIFICATE CONTENT */}
          <div className="certificate-content">
            {/* HEADER */}
            <div className="cert-header">
              <div className="cert-logo">🎓</div>
              <h1 className="cert-title">Certificate of Achievement</h1>
              <div className="cert-subtitle">EduPlatform Online Learning</div>
            </div>

            {/* MAIN CONTENT */}
            <div className="cert-main">
              <p className="cert-text">This is to certify that</p>
              
              <div className="cert-name-section">
                <h2 className="cert-name">{name}</h2>
                <div className="name-underline"></div>
              </div>

              <p className="cert-text">has successfully completed the online course</p>
              
              <h3 className="cert-course">{course.title}</h3>
              
              <div className="cert-details">
                <div className="detail-item">
                  <span className="detail-label">Completion Date:</span>
                  <span className="detail-value">{today}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Course Duration:</span>
                  <span className="detail-value">8 Hours</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Grade:</span>
                  <span className="detail-value">100%</span>
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div className="cert-footer">
              <div className="signature-section">
                <div className="signature">
                  <div className="signature-line"></div>
                  <p className="signature-text">John Smith</p>
                  <p className="signature-title">Course Instructor</p>
                </div>
                <div className="cert-seal">
                  <div className="seal-circle">
                    <div className="seal-inner">
                      <div className="seal-icon">✓</div>
                      <div className="seal-text">VERIFIED</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="cert-id">
                Certificate ID: EDU-{courseId.slice(-6).toUpperCase()}-{new Date().getFullYear()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="certificate-actions">
        <button 
          className="download-certificate-btn"
          onClick={downloadCertificate}
        >
          <span className="btn-icon">📥</span>
          <span>Download Certificate</span>
        </button>
        
        <button className="share-btn">
          <span className="btn-icon">🔗</span>
          <span>Share Achievement</span>
        </button>
        
        <button 
          className="back-btn"
          onClick={() => window.history.back()}
        >
          <span className="btn-icon">←</span>
          <span>Back to Course</span>
        </button>
      </div>

      {/* ACHIEVEMENT STATS */}
      <div className="achievement-stats">
        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-info">
            <h4>Course Completed</h4>
            <p>You've mastered all concepts</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <h4>Perfect Score</h4>
            <p>100% quiz performance</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-info">
            <h4>Skill Verified</h4>
            <p>Industry-recognized certificate</p>
          </div>
        </div>
      </div>
    </div>
  );
}
