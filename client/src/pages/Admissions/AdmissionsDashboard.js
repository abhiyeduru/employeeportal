import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AdmissionsSidebar from '../../components/AdmissionsSidebar';
import AdminHeader from '../../components/AdminHeader';
import StatsCard from '../../components/StatsCard';
import ActivityChart from '../../components/ActivityChart';
import './AdmissionsDashboard.css';

function AdmissionsDashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, studentsRes] = await Promise.all([
        axios.get('http://localhost:5001/api/admissions/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: {
          callsToday: 12,
          followUpsPending: 5,
          interestedStudents: 8,
          notAnswered: 3,
          paymentsCollected: 2400,
          newLeadsToday: 15
        }})),
        axios.get('http://localhost:5001/api/admissions/students', {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: [] }))
      ]);

      setStats(statsRes.data);
      setStudents(studentsRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      setStats({
        callsToday: 0,
        followUpsPending: 0,
        interestedStudents: 0,
        notAnswered: 0,
        paymentsCollected: 0,
        newLeadsToday: 0
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div className="admissions-loading">Loading dashboard...</div>;
  }

  return (
    <div className="admissions-layout">
      <AdmissionsSidebar />
      <div className="admissions-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="admissions-content">
          {/* Hero Section */}
          <div className="admissions-hero">
            <h1>Welcome back, {user?.name}! 📞</h1>
            <p>Track your calls, follow-ups, and payments in real-time</p>
          </div>

          {/* Stats Grid */}
          {stats && (
            <div className="stats-grid">
              <StatsCard 
                icon="📞" 
                label="Calls Today" 
                value={stats.callsToday}
                trend="+8"
              />
              <StatsCard 
                icon="⏰" 
                label="Follow-ups Pending" 
                value={stats.followUpsPending}
                trend="+3"
              />
              <StatsCard 
                icon="😊" 
                label="Interested Students" 
                value={stats.interestedStudents || 0}
                trend="+5"
              />
              <StatsCard 
                icon="❓" 
                label="Not Answered" 
                value={stats.notAnswered || 0}
                trend="+2"
              />
              <StatsCard 
                icon="💰" 
                label="Payments Collected" 
                value={`$${stats.paymentsCollected || 0}`}
                trend="+$2,400"
              />
              <StatsCard 
                icon="🆕" 
                label="New Leads Today" 
                value={stats.newLeadsToday || 0}
                trend="+12"
              />
            </div>
          )}

          {/* Charts Section */}
          <div className="charts-section">
            <ActivityChart title="Daily Call Activity" />
            <ActivityChart title="Weekly Status Trend" />
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <button className="action-btn primary">
              <span className="action-icon">📞</span>
              <span>Start Calling</span>
            </button>
            <button className="action-btn secondary" onClick={() => navigate('/admissions/students')}>
              <span className="action-icon">👥</span>
              <span>View Students</span>
            </button>
            <button className="action-btn secondary">
              <span className="action-icon">💰</span>
              <span>Update Payment</span>
            </button>
            <button className="action-btn secondary">
              <span className="action-icon">📝</span>
              <span>Add Notes</span>
            </button>
          </div>

          {/* Recent Students */}
          <div className="admissions-card">
            <div className="card-header">
              <h2>Recent Students</h2>
              <a href="/admissions/students" className="view-all">View All →</a>
            </div>
            <div className="students-preview">
              {students.slice(0, 5).map(student => (
                <div key={student.id} className="student-item">
                  <div className="student-info">
                    <p className="student-name">{student.name}</p>
                    <p className="student-phone">{student.phone}</p>
                  </div>
                  <div className="student-status">
                    <span className={`status-badge ${student.status?.toLowerCase()}`}>
                      {student.status || 'Not Answered'}
                    </span>
                  </div>
                  <button className="btn-icon">→</button>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Report */}
          <div className="admissions-card">
            <div className="card-header">
              <h2>Today's Performance</h2>
            </div>
            <div className="performance-grid">
              <div className="perf-item">
                <span className="perf-label">Calls Made</span>
                <span className="perf-value">{stats?.callsToday || 0}</span>
              </div>
              <div className="perf-item">
                <span className="perf-label">Conversion Rate</span>
                <span className="perf-value">45%</span>
              </div>
              <div className="perf-item">
                <span className="perf-label">Avg Call Duration</span>
                <span className="perf-value">3m 45s</span>
              </div>
              <div className="perf-item">
                <span className="perf-label">Follow-ups Set</span>
                <span className="perf-value">8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdmissionsDashboard;
