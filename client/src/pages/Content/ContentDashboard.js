import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ContentSidebar from '../../components/ContentSidebar';
import AdminHeader from '../../components/AdminHeader';
import StatsCard from '../../components/StatsCard';
import ActivityChart from '../../components/ActivityChart';
import './ContentDashboard.css';

function ContentDashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, tasksRes] = await Promise.all([
        axios.get('http://localhost:5001/api/content/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: {
          uploadsToday: 5,
          pendingTasks: 3,
          monthlyContent: 28,
          imageUploads: 12,
          documentUploads: 8,
          textPosts: 15,
          totalUploads: 45,
          published: 40,
          drafts: 5,
          avgSize: '2.5MB'
        }})),
        axios.get('http://localhost:5001/api/content/tasks', {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: [] }))
      ]);

      setStats(statsRes.data);
      setTasks(tasksRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      setStats({
        uploadsToday: 0,
        pendingTasks: 0,
        monthlyContent: 0,
        imageUploads: 0,
        documentUploads: 0,
        textPosts: 0,
        totalUploads: 0,
        published: 0,
        drafts: 0,
        avgSize: '0MB'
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
    return <div className="content-loading">Loading dashboard...</div>;
  }

  return (
    <div className="content-layout">
      <ContentSidebar />
      <div className="content-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="content-area">
          {/* Hero Section */}
          <div className="content-hero">
            <h1>Welcome back, {user?.name}! 📝</h1>
            <p>Manage your content uploads and track your daily progress</p>
          </div>

          {/* Stats Grid */}
          {stats && (
            <div className="stats-grid">
              <StatsCard 
                icon="📤" 
                label="Content Uploaded Today" 
                value={stats.uploadsToday}
                trend="+5"
              />
              <StatsCard 
                icon="⏳" 
                label="Pending Tasks" 
                value={stats.pendingTasks}
                trend="+2"
              />
              <StatsCard 
                icon="📊" 
                label="Monthly Content" 
                value={stats.monthlyContent}
                trend="+28"
              />
              <StatsCard 
                icon="🖼️" 
                label="Image Uploads" 
                value={stats.imageUploads}
                trend="+12"
              />
              <StatsCard 
                icon="📄" 
                label="Document Uploads" 
                value={stats.documentUploads}
                trend="+8"
              />
              <StatsCard 
                icon="✍️" 
                label="Text Posts" 
                value={stats.textPosts}
                trend="+15"
              />
            </div>
          )}

          {/* Charts Section */}
          <div className="charts-section">
            <ActivityChart title="Last 7 Days Content Activity" />
            <ActivityChart title="Monthly Content Trend" />
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <button className="action-btn primary" onClick={() => navigate('/content/upload')}>
              <span className="action-icon">📤</span>
              <span>Upload Content</span>
            </button>
            <button className="action-btn secondary" onClick={() => navigate('/content/text-editor')}>
              <span className="action-icon">✍️</span>
              <span>Add Text Post</span>
            </button>
            <button className="action-btn secondary" onClick={() => navigate('/content/daily-report')}>
              <span className="action-icon">📋</span>
              <span>Submit Daily Report</span>
            </button>
            <button className="action-btn secondary" onClick={() => navigate('/content/my-content')}>
              <span className="action-icon">📁</span>
              <span>View All Content</span>
            </button>
          </div>

          {/* Pending Tasks */}
          <div className="content-card">
            <div className="card-header">
              <h2>📋 Pending Tasks</h2>
              <a href="/content/tasks" className="view-all">View All →</a>
            </div>
            <div className="tasks-list">
              {tasks.slice(0, 5).map(task => (
                <div key={task.id} className="task-item">
                  <div className="task-info">
                    <p className="task-title">{task.title}</p>
                    <p className="task-deadline">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                  </div>
                  <div className="task-status">
                    <span className={`status-badge ${task.status?.toLowerCase()}`}>
                      {task.status || 'Pending'}
                    </span>
                  </div>
                  <button className="btn-icon">→</button>
                </div>
              ))}
            </div>
          </div>

          {/* Content Stats */}
          <div className="content-card">
            <div className="card-header">
              <h2>📊 Content Statistics</h2>
            </div>
            <div className="stats-grid-small">
              <div className="stat-item">
                <span className="stat-label">Total Uploads</span>
                <span className="stat-value">{stats?.totalUploads || 0}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Published</span>
                <span className="stat-value">{stats?.published || 0}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Drafts</span>
                <span className="stat-value">{stats?.drafts || 0}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Avg Upload Size</span>
                <span className="stat-value">{stats?.avgSize || '0MB'}</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="content-card">
            <div className="card-header">
              <h2>🕐 Recent Activity</h2>
            </div>
            <div className="activity-timeline">
              <div className="timeline-item">
                <span className="timeline-icon">📤</span>
                <div className="timeline-content">
                  <p className="timeline-title">Content uploaded</p>
                  <p className="timeline-time">2 hours ago</p>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-icon">✏️</span>
                <div className="timeline-content">
                  <p className="timeline-title">Text post created</p>
                  <p className="timeline-time">4 hours ago</p>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-icon">✅</span>
                <div className="timeline-content">
                  <p className="timeline-title">Task completed</p>
                  <p className="timeline-time">6 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContentDashboard;
