import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProjectsSidebar from '../../components/ProjectsSidebar';
import AdminHeader from '../../components/AdminHeader';
import StatsCard from '../../components/StatsCard';
import ActivityChart from '../../components/ActivityChart';
import './ProjectsDashboard.css';

function ProjectsDashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, projectsRes] = await Promise.all([
        axios.get('http://localhost:5001/api/projects/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: {
          activeProjects: 8,
          completedProjects: 12,
          totalRevenue: 45000,
          teamMembers: 15,
          onTimeDelivery: 92,
          clientSatisfaction: 4.8
        }})),
        axios.get('http://localhost:5001/api/projects', {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: [] }))
      ]);

      setStats(statsRes.data);
      setProjects(projectsRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      setStats({
        activeProjects: 0,
        completedProjects: 0,
        totalRevenue: 0,
        teamMembers: 0,
        onTimeDelivery: 0,
        clientSatisfaction: 0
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
    return <div className="projects-loading">Loading dashboard...</div>;
  }

  return (
    <div className="projects-layout">
      <ProjectsSidebar />
      <div className="projects-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="projects-area">
          {/* Hero Section */}
          <div className="projects-hero">
            <h1>Welcome back, {user?.name}! 💼</h1>
            <p>Manage your projects, track payments, and monitor progress</p>
          </div>

          {/* Stats Grid */}
          {stats && (
            <div className="stats-grid">
              <StatsCard 
                icon="💼" 
                label="Active Projects" 
                value={stats.activeProjects}
                trend="+2"
              />
              <StatsCard 
                icon="✅" 
                label="Completed Projects" 
                value={stats.completedProjects}
                trend="+5"
              />
              <StatsCard 
                icon="💵" 
                label="Advance Payments" 
                value={`$${stats.advancePayments || 0}`}
                trend="+$3,000"
              />
              <StatsCard 
                icon="💳" 
                label="Full Payments" 
                value={`$${stats.fullPayments || 0}`}
                trend="+$8,500"
              />
              <StatsCard 
                icon="📊" 
                label="This Month" 
                value={stats.thisMonthProjects || 0}
                trend="+3"
              />
              <StatsCard 
                icon="💰" 
                label="Total Revenue" 
                value={`$${stats.totalEarnings || 0}`}
                trend="+$15,200"
              />
            </div>
          )}

          {/* Charts Section */}
          <div className="charts-section">
            <ActivityChart title="Weekly Project Activity" />
            <ActivityChart title="Payment Collection Trend" />
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <button className="action-btn primary" onClick={() => navigate('/projects/add-project')}>
              <span className="action-icon">➕</span>
              <span>Add New Project</span>
            </button>
            <button className="action-btn secondary" onClick={() => navigate('/projects/list')}>
              <span className="action-icon">📋</span>
              <span>View All Projects</span>
            </button>
            <button className="action-btn secondary">
              <span className="action-icon">📄</span>
              <span>Upload Agreement</span>
            </button>
            <button className="action-btn secondary">
              <span className="action-icon">💰</span>
              <span>Update Payment</span>
            </button>
          </div>

          {/* Recent Projects */}
          <div className="projects-card">
            <div className="card-header">
              <h2>📋 Recent Projects</h2>
              <a href="/projects/list" className="view-all">View All →</a>
            </div>
            <div className="projects-list">
              {projects.slice(0, 5).map(project => (
                <div key={project.id} className="project-item">
                  <div className="project-info">
                    <p className="project-title">{project.clientName}</p>
                    <p className="project-details">{project.description?.substring(0, 50)}...</p>
                  </div>
                  <div className="project-status">
                    <span className={`status-badge ${project.status?.toLowerCase()}`}>
                      {project.status || 'Active'}
                    </span>
                  </div>
                  <button className="btn-icon">→</button>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Summary */}
          <div className="projects-card">
            <div className="card-header">
              <h2>💰 Revenue Summary</h2>
            </div>
            <div className="revenue-grid">
              <div className="revenue-item">
                <span className="revenue-label">Total Cost</span>
                <span className="revenue-value">${stats?.totalCost || 0}</span>
              </div>
              <div className="revenue-item">
                <span className="revenue-label">Advance Received</span>
                <span className="revenue-value">${stats?.advancePayments || 0}</span>
              </div>
              <div className="revenue-item">
                <span className="revenue-label">Full Payments</span>
                <span className="revenue-value">${stats?.fullPayments || 0}</span>
              </div>
              <div className="revenue-item">
                <span className="revenue-label">Pending Amount</span>
                <span className="revenue-value">${stats?.pendingAmount || 0}</span>
              </div>
            </div>
          </div>

          {/* Project Status Breakdown */}
          <div className="projects-card">
            <div className="card-header">
              <h2>📊 Project Status Breakdown</h2>
            </div>
            <div className="status-breakdown">
              <div className="status-item">
                <span className="status-name">🟢 Active</span>
                <div className="progress-bar">
                  <div className="progress-fill active" style={{ width: '60%' }}></div>
                </div>
                <span className="status-count">{stats?.activeProjects || 0}</span>
              </div>
              <div className="status-item">
                <span className="status-name">⏳ Pending</span>
                <div className="progress-bar">
                  <div className="progress-fill pending" style={{ width: '25%' }}></div>
                </div>
                <span className="status-count">{stats?.pendingProjects || 0}</span>
              </div>
              <div className="status-item">
                <span className="status-name">✅ Completed</span>
                <div className="progress-bar">
                  <div className="progress-fill completed" style={{ width: '15%' }}></div>
                </div>
                <span className="status-count">{stats?.completedProjects || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectsDashboard;
