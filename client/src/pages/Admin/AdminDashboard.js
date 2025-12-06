import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';
import StatsCard from '../../components/StatsCard';
import ActivityChart from '../../components/ActivityChart';
import './AdminDashboard.css';

function AdminDashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [activityLogs, setActivityLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, employeesRes, logsRes] = await Promise.all([
        axios.get('http://localhost:5001/api/admin/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5001/api/admin/employees', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5001/api/admin/activity-logs', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setStats(statsRes.data);
      setEmployees(employeesRes.data);
      setActivityLogs(logsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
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
    return <div className="admin-loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="admin-content">
          {/* Hero Section */}
          <div className="admin-hero">
            <h1>Welcome back, {user?.name}! 👋</h1>
            <p>Here's what's happening with your teams today</p>
          </div>

          {/* Stats Grid */}
          {stats && (
            <div className="stats-grid">
              <StatsCard 
                icon="👥" 
                label="Total Students" 
                value={stats.totalStudents}
                trend="+12%"
              />
              <StatsCard 
                icon="👨‍💼" 
                label="Total Employees" 
                value={stats.totalEmployees}
                trend="+2"
              />
              <StatsCard 
                icon="📞" 
                label="Calls Today" 
                value={stats.callsToday}
                trend="+8"
              />
              <StatsCard 
                icon="💰" 
                label="Payments Today" 
                value={`$${stats.paymentsToday}`}
                trend="+$2,400"
              />
              <StatsCard 
                icon="📝" 
                label="Content Uploads" 
                value={stats.contentUploadsToday}
                trend="+5"
              />
              <StatsCard 
                icon="📊" 
                label="Marketing Spend" 
                value={`$${stats.marketingSpendToday}`}
                trend="+$1,200"
              />
              <StatsCard 
                icon="💼" 
                label="Projects Revenue" 
                value={`$${stats.projectsRevenueToday}`}
                trend="+$5,000"
              />
              <StatsCard 
                icon="🎬" 
                label="Social Media Uploads" 
                value={stats.socialMediaUploadsToday}
                trend="+12"
              />
            </div>
          )}

          {/* Charts Section */}
          <div className="charts-section">
            <ActivityChart title="Weekly Activity Trend" />
            <ActivityChart title="Team Performance" />
          </div>

          {/* Recent Activity */}
          <div className="admin-card">
            <div className="card-header">
              <h2>Recent Activity</h2>
              <a href="/admin/activity-logs" className="view-all">View All →</a>
            </div>
            <div className="activity-list">
              {activityLogs.slice(0, 5).map(log => (
                <div key={log.id} className="activity-item">
                  <div className="activity-icon">
                    {log.type === 'call' && '📞'}
                    {log.type === 'payment' && '💰'}
                    {log.type === 'upload' && '📤'}
                    {log.type === 'login' && '🔐'}
                  </div>
                  <div className="activity-details">
                    <p className="activity-title">{log.description}</p>
                    <p className="activity-time">{new Date(log.timestamp).toLocaleString()}</p>
                  </div>
                  <span className={`activity-badge ${log.type}`}>{log.type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="admin-card">
            <div className="card-header">
              <h2>🚀 Quick Actions</h2>
            </div>
            <div className="quick-actions-grid">
              <button className="action-btn" onClick={() => navigate('/admissions/students')}>
                <span className="action-icon">👨‍🎓</span>
                <span>Students</span>
              </button>
              <button className="action-btn" onClick={() => navigate('/admissions')}>
                <span className="action-icon">📞</span>
                <span>Admissions</span>
              </button>
              <button className="action-btn" onClick={() => navigate('/content')}>
                <span className="action-icon">📝</span>
                <span>Content</span>
              </button>
              <button className="action-btn" onClick={() => navigate('/marketing')}>
                <span className="action-icon">📊</span>
                <span>Marketing</span>
              </button>
              <button className="action-btn" onClick={() => navigate('/projects')}>
                <span className="action-icon">💼</span>
                <span>Projects</span>
              </button>
              <button className="action-btn" onClick={() => navigate('/social-media')}>
                <span className="action-icon">🎬</span>
                <span>Social Media</span>
              </button>
              <button className="action-btn" onClick={() => navigate('/social-media/activity-logs')}>
                <span className="action-icon">📋</span>
                <span>Activity Logs</span>
              </button>
              <button className="action-btn" onClick={() => navigate('/admin/employees')}>
                <span className="action-icon">⚙️</span>
                <span>Settings</span>
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="quick-stat-item">
              <h3>Active Employees</h3>
              <p className="stat-number">{employees.filter(e => e.active).length}</p>
            </div>
            <div className="quick-stat-item">
              <h3>Teams</h3>
              <p className="stat-number">6</p>
            </div>
            <div className="quick-stat-item">
              <h3>System Status</h3>
              <p className="stat-status">🟢 Operational</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
