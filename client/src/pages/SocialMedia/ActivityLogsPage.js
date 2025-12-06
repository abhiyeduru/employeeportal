import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SocialMediaSidebar from '../../components/SocialMediaSidebar';
import AdminHeader from '../../components/AdminHeader';
import './ActivityLogsPage.css';

function ActivityLogsPage({ user }) {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    action: 'all',
    platform: 'all',
    searchTerm: ''
  });

  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const actions = [
    'All Actions',
    'Reel Uploaded',
    'Poster Uploaded',
    'Caption Updated',
    'Performance Updated',
    'File Deleted',
    'Campaign Added',
    'Report Submitted'
  ];

  const platforms = ['All', 'Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'TikTok'];

  useEffect(() => {
    fetchLogs();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [logs, filters]);

  const fetchLogs = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/social-media/activity-logs', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setLogs(response.data || []);
    } catch (error) {
      console.error('Error fetching logs:', error);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = logs;

    if (filters.action !== 'all') {
      filtered = filtered.filter(log => log.action === filters.action);
    }

    if (filters.platform !== 'all') {
      filtered = filtered.filter(log => log.platform === filters.platform);
    }

    if (filters.searchTerm) {
      filtered = filtered.filter(log =>
        log.contentName?.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        log.employee?.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    setFilteredLogs(filtered);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getActionIcon = (action) => {
    const icons = {
      'Reel Uploaded': '🎥',
      'Poster Uploaded': '📸',
      'Caption Updated': '📝',
      'Performance Updated': '📊',
      'File Deleted': '🗑️',
      'Campaign Added': '🎯',
      'Report Submitted': '📋'
    };
    return icons[action] || '📌';
  };

  const getActionColor = (action) => {
    const colors = {
      'Reel Uploaded': '#dbeafe',
      'Poster Uploaded': '#fce7f3',
      'Caption Updated': '#fef3c7',
      'Performance Updated': '#dcfce7',
      'File Deleted': '#fee2e2',
      'Campaign Added': '#e9d5ff',
      'Report Submitted': '#d1d5db'
    };
    return colors[action] || '#f1f5f9';
  };

  if (loading) {
    return <div className="social-media-loading">Loading activity logs...</div>;
  }

  return (
    <div className="social-media-layout">
      <SocialMediaSidebar />
      <div className="social-media-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="social-media-area">
          <div className="logs-container">
            <div className="logs-header">
              <h1>📊 Activity Logs</h1>
              <p>Track all social media team activities and changes</p>
            </div>

            {/* Filters */}
            <div className="logs-filters">
              <div className="filter-group">
                <label>Action</label>
                <select name="action" value={filters.action} onChange={handleFilterChange}>
                  <option value="all">All Actions</option>
                  {actions.slice(1).map(action => (
                    <option key={action} value={action}>{action}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Platform</label>
                <select name="platform" value={filters.platform} onChange={handleFilterChange}>
                  {platforms.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group search">
                <label>Search</label>
                <input
                  type="text"
                  name="searchTerm"
                  value={filters.searchTerm}
                  onChange={handleFilterChange}
                  placeholder="Search by content or employee..."
                />
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="activity-timeline">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-marker">
                      <div className="marker-dot"></div>
                      {idx < filteredLogs.length - 1 && <div className="marker-line"></div>}
                    </div>
                    <div className="timeline-content">
                      <div className="log-card" style={{ backgroundColor: getActionColor(log.action) }}>
                        <div className="log-header">
                          <span className="action-icon">{getActionIcon(log.action)}</span>
                          <div className="log-title">
                            <h3>{log.action}</h3>
                            <p className="log-time">{log.timestamp || 'Just now'}</p>
                          </div>
                        </div>
                        <div className="log-details">
                          {log.contentName && (
                            <p className="detail-item">
                              <span className="detail-label">Content:</span>
                              <span className="detail-value">{log.contentName}</span>
                            </p>
                          )}
                          {log.platform && (
                            <p className="detail-item">
                              <span className="detail-label">Platform:</span>
                              <span className="platform-tag">{log.platform}</span>
                            </p>
                          )}
                          {log.employee && (
                            <p className="detail-item">
                              <span className="detail-label">Employee:</span>
                              <span className="detail-value">{log.employee}</span>
                            </p>
                          )}
                          {log.description && (
                            <p className="detail-item description">
                              {log.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-logs">
                  <p>📭 No activity logs found</p>
                  <p className="subtitle">Try adjusting your filters</p>
                </div>
              )}
            </div>

            {/* Activity Summary */}
            <div className="activity-summary">
              <div className="summary-card">
                <span className="summary-icon">📊</span>
                <div className="summary-content">
                  <p className="summary-label">Total Activities</p>
                  <p className="summary-value">{filteredLogs.length}</p>
                </div>
              </div>
              <div className="summary-card">
                <span className="summary-icon">🎥</span>
                <div className="summary-content">
                  <p className="summary-label">Reels Uploaded</p>
                  <p className="summary-value">
                    {filteredLogs.filter(l => l.action === 'Reel Uploaded').length}
                  </p>
                </div>
              </div>
              <div className="summary-card">
                <span className="summary-icon">📸</span>
                <div className="summary-content">
                  <p className="summary-label">Posters Uploaded</p>
                  <p className="summary-value">
                    {filteredLogs.filter(l => l.action === 'Poster Uploaded').length}
                  </p>
                </div>
              </div>
              <div className="summary-card">
                <span className="summary-icon">📊</span>
                <div className="summary-content">
                  <p className="summary-label">Performance Updates</p>
                  <p className="summary-value">
                    {filteredLogs.filter(l => l.action === 'Performance Updated').length}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Breakdown */}
            <div className="breakdown-card">
              <div className="card-header">
                <h2>📈 Action Breakdown</h2>
              </div>
              <div className="breakdown-grid">
                {actions.slice(1).map(action => {
                  const count = filteredLogs.filter(l => l.action === action).length;
                  const percentage = filteredLogs.length > 0 ? (count / filteredLogs.length * 100).toFixed(0) : 0;
                  return (
                    <div key={action} className="breakdown-item">
                      <div className="breakdown-header">
                        <span className="breakdown-icon">{getActionIcon(action)}</span>
                        <span className="breakdown-label">{action}</span>
                      </div>
                      <div className="breakdown-bar">
                        <div className="bar-fill" style={{ width: `${percentage}%` }}></div>
                      </div>
                      <div className="breakdown-stats">
                        <span className="stat-count">{count}</span>
                        <span className="stat-percent">{percentage}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ActivityLogsPage;
