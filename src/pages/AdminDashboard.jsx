import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./pages.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0 });

  /* ================= FETCH REQUESTS ================= */
  const fetchRequests = async () => {
    try {
      const res = await api.get("/enrollments/admin/requests");
      setRequests(res.data);
      
      // Calculate stats
      const pending = res.data.filter(req => req.status === 'pending').length;
      const approved = res.data.filter(req => req.status === 'approved').length;
      setStats({ total: res.data.length, pending, approved });
    } catch (err) {
      console.error("ADMIN FETCH ERROR:", err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  /* ================= APPROVE REQUEST ================= */
  const approveRequest = async (id) => {
    try {
      await api.post(`/enrollments/admin/approve/${id}`);
      alert("✅ Request approved successfully!");
      fetchRequests();
    } catch (err) {
      console.error("APPROVAL ERROR:", err);
      alert("❌ Approval failed. Please try again.");
    }
  };

  const handleLogout = () => {
    navigate("/admin/login");
  };

  return (
    <div className="modern-admin-dashboard">
      {/* ADMIN HEADER */}
      <div className="admin-header">
        <div className="admin-header-content">
          <div className="admin-brand">
            <h1 className="admin-title">🛡️ Admin Dashboard</h1>
            <p className="admin-subtitle">Manage enrollment requests and platform operations</p>
          </div>
          <button className="admin-logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="admin-stats">
        <div className="stat-card total">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Requests</p>
          </div>
        </div>
        <div className="stat-card pending">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{stats.pending}</h3>
            <p>Pending</p>
          </div>
        </div>
        <div className="stat-card approved">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{stats.approved}</h3>
            <p>Approved</p>
          </div>
        </div>
      </div>

      {/* REQUESTS SECTION */}
      <div className="admin-content">
        <div className="section-header">
          <h2 className="section-title">Pending Enrollment Requests</h2>
          <p className="section-subtitle">Review and approve student enrollment requests</p>
        </div>

        {requests.length === 0 ? (
          <div className="admin-empty-state">
            <div className="empty-icon">🎉</div>
            <h3>All caught up!</h3>
            <p>No pending enrollment requests at the moment.</p>
          </div>
        ) : (
          <div className="modern-request-grid">
            {requests.map((req) => (
              <div className="modern-request-card" key={req._id}>
                <div className="request-header">
                  <h3 className="course-name">{req.courseTitle}</h3>
                  <span className={`modern-status-badge ${req.status}`}>
                    {req.status === 'pending' ? '⏳ PENDING' : '✅ APPROVED'}
                  </span>
                </div>
                
                <div className="request-details">
                  <div className="detail-item">
                    <span className="detail-label">👨‍🎓 Student:</span>
                    <span className="detail-value">{req.studentName}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">📅 Requested:</span>
                    <span className="detail-value">Recently</span>
                  </div>
                </div>

                <div className="request-actions">
                  <button
                    className="modern-approve-btn"
                    onClick={() => approveRequest(req._id)}
                    disabled={req.status === 'approved'}
                  >
                    {req.status === 'approved' ? '✅ Approved' : '🚀 Approve Request'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
