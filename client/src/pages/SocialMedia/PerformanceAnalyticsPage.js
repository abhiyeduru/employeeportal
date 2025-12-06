import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SocialMediaSidebar from '../../components/SocialMediaSidebar';
import AdminHeader from '../../components/AdminHeader';
import ActivityChart from '../../components/ActivityChart';
import './PerformanceAnalyticsPage.css';

function PerformanceAnalyticsPage({ user }) {
  const [analytics, setAnalytics] = useState([]);
  const [formData, setFormData] = useState({
    contentTitle: '',
    platform: 'Instagram',
    likes: 0,
    comments: 0,
    shares: 0,
    saves: 0,
    reach: 0,
    impressions: 0,
    engagementRate: 0,
    date: new Date().toISOString().split('T')[0]
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const platforms = ['Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'TikTok'];

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/social-media/analytics', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setAnalytics(response.data || []);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setAnalytics([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'contentTitle' || name === 'platform' || name === 'date' 
        ? value 
        : parseFloat(value) || 0
    }));
  };

  const calculateEngagementRate = () => {
    const { likes, comments, shares, saves, reach } = formData;
    if (reach === 0) return 0;
    const totalEngagement = likes + comments + shares + saves;
    return ((totalEngagement / reach) * 100).toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.contentTitle || !formData.platform) {
      setMessage('Please fill in required fields');
      return;
    }

    try {
      const dataToSubmit = {
        ...formData,
        engagementRate: calculateEngagementRate()
      };

      await axios.post('http://localhost:5001/api/social-media/analytics', dataToSubmit, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage('Performance data added successfully!');
      setFormData({
        contentTitle: '',
        platform: 'Instagram',
        likes: 0,
        comments: 0,
        shares: 0,
        saves: 0,
        reach: 0,
        impressions: 0,
        engagementRate: 0,
        date: new Date().toISOString().split('T')[0]
      });

      setTimeout(() => fetchAnalytics(), 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error adding performance data');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div className="social-media-loading">Loading analytics...</div>;
  }

  const totalEngagement = analytics.reduce((sum, item) => 
    sum + (item.likes || 0) + (item.comments || 0) + (item.shares || 0), 0
  );

  const avgEngagementRate = analytics.length > 0
    ? (analytics.reduce((sum, item) => sum + (item.engagementRate || 0), 0) / analytics.length).toFixed(2)
    : 0;

  return (
    <div className="social-media-layout">
      <SocialMediaSidebar />
      <div className="social-media-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="social-media-area">
          <div className="analytics-container">
            <div className="analytics-header">
              <h1>📊 Performance Analytics</h1>
              <p>Track and manage your content performance metrics</p>
            </div>

            {message && (
              <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}

            {/* Stats Overview */}
            <div className="stats-overview">
              <div className="stat-card">
                <span className="stat-icon">💬</span>
                <div className="stat-content">
                  <p className="stat-label">Total Engagement</p>
                  <p className="stat-value">{totalEngagement}</p>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📈</span>
                <div className="stat-content">
                  <p className="stat-label">Avg Engagement Rate</p>
                  <p className="stat-value">{avgEngagementRate}%</p>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📋</span>
                <div className="stat-content">
                  <p className="stat-label">Total Records</p>
                  <p className="stat-value">{analytics.length}</p>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="charts-section">
              <ActivityChart title="Engagement Growth Over Time" />
              <ActivityChart title="Platform Comparative Performance" />
            </div>

            {/* Add Performance Form */}
            <div className="analytics-card">
              <div className="card-header">
                <h2>➕ Add Performance Data</h2>
              </div>

              <form onSubmit={handleSubmit} className="analytics-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Content Title *</label>
                    <input
                      type="text"
                      name="contentTitle"
                      value={formData.contentTitle}
                      onChange={handleInputChange}
                      placeholder="Enter content title"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Platform *</label>
                    <select name="platform" value={formData.platform} onChange={handleInputChange}>
                      {platforms.map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Likes</label>
                    <input
                      type="number"
                      name="likes"
                      value={formData.likes}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>

                  <div className="form-group">
                    <label>Comments</label>
                    <input
                      type="number"
                      name="comments"
                      value={formData.comments}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>

                  <div className="form-group">
                    <label>Shares</label>
                    <input
                      type="number"
                      name="shares"
                      value={formData.shares}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>

                  <div className="form-group">
                    <label>Saves</label>
                    <input
                      type="number"
                      name="saves"
                      value={formData.saves}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Reach</label>
                    <input
                      type="number"
                      name="reach"
                      value={formData.reach}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>

                  <div className="form-group">
                    <label>Impressions</label>
                    <input
                      type="number"
                      name="impressions"
                      value={formData.impressions}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>

                  <div className="form-group">
                    <label>Engagement Rate (%)</label>
                    <input
                      type="number"
                      value={calculateEngagementRate()}
                      disabled
                      step="0.01"
                    />
                  </div>
                </div>

                <button type="submit" className="btn-submit">📊 Add Performance Data</button>
              </form>
            </div>

            {/* Analytics Table */}
            <div className="analytics-card">
              <div className="card-header">
                <h2>📈 Analytics Table</h2>
              </div>

              <div className="table-wrapper">
                {analytics.length > 0 ? (
                  <table className="analytics-table">
                    <thead>
                      <tr>
                        <th>Content Title</th>
                        <th>Platform</th>
                        <th>Engagement Score</th>
                        <th>Reach</th>
                        <th>Date</th>
                        <th>Growth %</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analytics.map((item, idx) => (
                        <tr key={idx}>
                          <td>{item.contentTitle}</td>
                          <td>
                            <span className="platform-badge">{item.platform}</span>
                          </td>
                          <td>
                            <span className="engagement-score">
                              {((item.likes || 0) + (item.comments || 0) + (item.shares || 0))}
                            </span>
                          </td>
                          <td>{item.reach || 0}</td>
                          <td>{item.date}</td>
                          <td>
                            <span className="growth-badge">+{item.engagementRate || 0}%</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="no-data">
                    <p>📭 No analytics data yet</p>
                    <p className="subtitle">Add performance data to see analytics</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerformanceAnalyticsPage;
