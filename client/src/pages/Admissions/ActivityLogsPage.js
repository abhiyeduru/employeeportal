import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ActivityLogsPage.css';

function ActivityLogsPage({ user }) {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [filterDate, setFilterDate] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchActivityLogs();
  }, []);

  useEffect(() => {
    filterLogs();
  }, [logs, filterDate, filterType]);

  const fetchActivityLogs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admissions/activity-logs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLogs(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error fetching logs:', error);
      setError('Failed to load activity logs');
      setLogs([]);
    }
  };

  const filterLogs = () => {
    let filtered = logs;

    if (filterDate) {
      filtered = filtered.filter(log => {
        const logDate = new Date(log.timestamp).toISOString().split('T')[0];
        return logDate === filterDate;
      });
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(log => log.type === filterType);
    }

    setFilteredLogs(filtered);
  };

  const getActivityIcon = (type) => {
    const icons = {
      CALL_UPDATED: '📞',
      STATUS_CHANGED: '🔄',
      NOTE_ADDED: '📝',
      PAYMENT_ADDED: '💳',
      FOLLOWUP_UPDATED: '📋',
      STUDENT_VIEWED: '👁️',
      REPORT_SUBMITTED: '📤'
    };
    return icons[type] || '📋';
  };

  const getActivityDescription = (log) => {
    const descriptions = {
      CALL_UPDATED: `Updated call status for ${log.studentName}`,
      STATUS_CHANGED: `Changed status to ${log.newStatus}`,
      NOTE_ADDED: `Added note for ${log.studentName}`,
      PAYMENT_ADDED: `Added payment of ₹${log.amount}`,
      FOLLOWUP_UPDATED: `Updated follow-up for ${log.studentName}`,
      STUDENT_VIEWED: `Viewed student profile: ${log.studentName}`,
      REPORT_SUBMITTED: `Submitted daily work report`
    };
    return descriptions[log.type] || log.description;
  };

  const todayCount = logs.filter(log => {
    const logDate = new Date(log.timestamp).toISOString().split('T')[0];
    const today = new Date().toISOString().split('T')[0];
    return logDate === today;
  }).length;

  return (
    <div className="activity-logs-container">
      <div className="logs-header">
        <h1>📋 Activity Logs</h1>
        <p>Your personal activity history</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="logs-stats">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-label">Total Actions</div>
          <div className="stat-value">{logs.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-label">Today's Actions</div>
          <div className="stat-value">{todayCount}</div>
        </div>
      </div>

      <div className="logs-filters">
        <div className="filter-group">
          <label>Filter by Date:</label>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>Filter by Type:</label>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Activities</option>
            <option value="CALL_UPDATED">📞 Call Updated</option>
            <option value="STATUS_CHANGED">🔄 Status Changed</option>
            <option value="NOTE_ADDED">📝 Note Added</option>
            <option value="PAYMENT_ADDED">💳 Payment Added</option>
            <option value="FOLLOWUP_UPDATED">📋 Follow-up Updated</option>
            <option value="STUDENT_VIEWED">👁️ Student Viewed</option>
            <option value="REPORT_SUBMITTED">📤 Report Submitted</option>
          </select>
        </div>
        {(filterDate || filterType !== 'all') && (
          <button
            className="btn btn-secondary"
            onClick={() => {
              setFilterDate('');
              setFilterType('all');
            }}
          >
            Clear Filters
          </button>
        )}
      </div>

      <div className="logs-list">
        {filteredLogs.length > 0 ? (
          filteredLogs.map((log, idx) => (
            <div key={idx} className="log-item">
              <div className="log-icon">{getActivityIcon(log.type)}</div>
              <div className="log-content">
                <div className="log-description">{getActivityDescription(log)}</div>
                <div className="log-time">
                  {new Date(log.timestamp).toLocaleString()}
                </div>
              </div>
              <div className="log-type-badge">{log.type}</div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p>No activity logs found</p>
            <p className="empty-hint">Your activities will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ActivityLogsPage;
