import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ActivityLogsPage.css';

function ActivityLogsPage({ user }) {
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/activity-logs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLogs(res.data);
    } catch (error) {
      setError('Failed to load activity logs');
    }
  };

  const getLogIcon = (type) => {
    const icons = {
      EMPLOYEE_CREATED: '👤',
      EMPLOYEE_UPDATED: '✏️',
      EMPLOYEE_DELETED: '🗑️',
      STUDENT_ADDED: '📞',
      CONTENT_UPLOADED: '📊',
      CAMPAIGN_CREATED: '💼',
      PROJECT_CREATED: '💼',
      POST_CREATED: '🎬'
    };
    return icons[type] || '📋';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>📋 Activity Logs</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Description</th>
                <th>Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {logs.length > 0 ? (
                logs.map(log => (
                  <tr key={log.id}>
                    <td>
                      <span className="log-badge">
                        {getLogIcon(log.type)} {log.type}
                      </span>
                    </td>
                    <td>{log.description}</td>
                    <td>{new Date(log.timestamp).toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="3" style={{ textAlign: 'center', padding: '20px' }}>No activity logs yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ActivityLogsPage;
