import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SocialMediaSidebar from '../../components/SocialMediaSidebar';
import AdminHeader from '../../components/AdminHeader';
import StatsCard from '../../components/StatsCard';
import ActivityChart from '../../components/ActivityChart';
import './Dashboard.css';

function SocialMediaDashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [recentContent, setRecentContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, contentRes] = await Promise.all([
        axios.get('http://localhost:5001/api/social-media/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5001/api/social-media/content', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setStats(statsRes.data);
      setRecentContent(contentRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching data:', error);
      // Set default stats if API fails
      setStats({
        reelsUploadedToday: 0,
        postersUploadedToday: 0,
        totalContentMonth: 0,
        bestPerformingReel: 'N/A',
        platformsActive: 5,
        engagementToday: 0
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
    return <div className="social-media-loading">Loading dashboard...</div>;
  }

  return (
    <div className="social-media-layout">
      <SocialMediaSidebar />
      <div className="social-media-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="social-media-area">
          {/* Hero Section */}
          <div className="social-media-hero">
            <h1>Welcome back, {user?.name}! 🎬</h1>
            <p>Manage your social media content, track performance, and engage with your audience</p>
          </div>

          {/* Stats Grid */}
          {stats && (
            <div className="stats-grid">
              <StatsCard 
                icon="🎥" 
                label="Reels Uploaded Today" 
                value={stats.reelsUploadedToday || 0}
                trend="+2"
              />
              <StatsCard 
                icon="📸" 
                label="Posters Uploaded Today" 
                value={stats.postersUploadedToday || 0}
                trend="+3"
              />
              <StatsCard 
                icon="📊" 
                label="Total Content This Month" 
                value={stats.totalContentMonth || 0}
                trend="+12"
              />
              <StatsCard 
                icon="⭐" 
                label="Best Performing Reel" 
                value={stats.bestPerformingReel || 'N/A'}
                trend="2.5K likes"
              />
              <StatsCard 
                icon="🌐" 
                label="Platforms Active" 
                value={stats.platformsActive || 0}
                trend="All active"
              />
              <StatsCard 
                icon="💬" 
                label="Engagement Today" 
                value={stats.engagementToday || 0}
                trend="+450"
              />
            </div>
          )}

          {/* Charts Section */}
          <div className="charts-section">
            <ActivityChart title="Weekly Uploads (Reels + Posters)" />
            <ActivityChart title="Engagement Trend" />
          </div>

          {/* Platform Performance */}
          <div className="social-media-card">
            <div className="card-header">
              <h2>🎯 Platform-wise Performance</h2>
            </div>
            <div className="platform-performance">
              <div className="platform-item">
                <span className="platform-name">📺 YouTube</span>
                <div className="performance-bar">
                  <div className="performance-fill" style={{ width: '85%' }}></div>
                </div>
                <span className="performance-value">8.5K engagement</span>
              </div>
              <div className="platform-item">
                <span className="platform-name">📱 Instagram</span>
                <div className="performance-bar">
                  <div className="performance-fill" style={{ width: '92%' }}></div>
                </div>
                <span className="performance-value">9.2K engagement</span>
              </div>
              <div className="platform-item">
                <span className="platform-name">👥 Facebook</span>
                <div className="performance-bar">
                  <div className="performance-fill" style={{ width: '65%' }}></div>
                </div>
                <span className="performance-value">6.5K engagement</span>
              </div>
              <div className="platform-item">
                <span className="platform-name">💼 LinkedIn</span>
                <div className="performance-bar">
                  <div className="performance-fill" style={{ width: '72%' }}></div>
                </div>
                <span className="performance-value">7.2K engagement</span>
              </div>
              <div className="platform-item">
                <span className="platform-name">🎵 TikTok</span>
                <div className="performance-bar">
                  <div className="performance-fill" style={{ width: '88%' }}></div>
                </div>
                <span className="performance-value">8.8K engagement</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <button className="action-btn primary" onClick={() => navigate('/social-media/upload-reel')}>
              <span className="action-icon">🎥</span>
              <span>Upload Reel</span>
            </button>
            <button className="action-btn primary" onClick={() => navigate('/social-media/upload-poster')}>
              <span className="action-icon">📸</span>
              <span>Upload Poster</span>
            </button>
            <button className="action-btn secondary" onClick={() => navigate('/social-media/performance')}>
              <span className="action-icon">📊</span>
              <span>Add Performance Report</span>
            </button>
            <button className="action-btn secondary" onClick={() => navigate('/social-media/content')}>
              <span className="action-icon">📁</span>
              <span>View All Uploads</span>
            </button>
          </div>

          {/* Recent Content */}
          <div className="social-media-card">
            <div className="card-header">
              <h2>📤 Recent Uploads</h2>
              <a href="/social-media/content" className="view-all">View All →</a>
            </div>
            <div className="content-list">
              {recentContent.length > 0 ? (
                recentContent.map((content, idx) => (
                  <div key={idx} className="content-item">
                    <div className="content-preview">
                      <div className="preview-placeholder">
                        {content.type === 'reel' ? '🎥' : '📸'}
                      </div>
                    </div>
                    <div className="content-info">
                      <p className="content-title">{content.title || 'Untitled'}</p>
                      <p className="content-details">
                        {content.type} • {content.platforms?.join(', ') || 'Multiple'} • {content.date || 'Today'}
                      </p>
                    </div>
                    <div className="content-engagement">
                      <span className="engagement-stat">❤️ {content.likes || 0}</span>
                      <span className="engagement-stat">💬 {content.comments || 0}</span>
                    </div>
                    <button className="btn-icon">→</button>
                  </div>
                ))
              ) : (
                <p className="no-content">No content uploaded yet</p>
              )}
            </div>
          </div>

          {/* Daily Work Report */}
          <div className="social-media-card">
            <div className="card-header">
              <h2>📋 Daily Work Summary</h2>
            </div>
            <div className="work-summary">
              <div className="summary-item">
                <span className="summary-label">Worked Today</span>
                <span className="summary-value">✅ Yes</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Reels Uploaded</span>
                <span className="summary-value">{stats?.reelsUploadedToday || 0}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Posters Uploaded</span>
                <span className="summary-value">{stats?.postersUploadedToday || 0}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Hours Worked</span>
                <span className="summary-value">8 hrs</span>
              </div>
            </div>
            <button className="btn-primary" onClick={() => navigate('/social-media/daily-report')}>
              Update Daily Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SocialMediaDashboard;
