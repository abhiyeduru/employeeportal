import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SocialMediaSidebar from '../../components/SocialMediaSidebar';
import AdminHeader from '../../components/AdminHeader';
import './DailyReportPage.css';

function DailyReportPage({ user }) {
  const [reports, setReports] = useState([]);
  const [formData, setFormData] = useState({
    workedToday: 'yes',
    reelsUploaded: 0,
    postersUploaded: 0,
    performanceUpdated: 'no',
    hoursWorked: 8,
    summary: '',
    date: new Date().toISOString().split('T')[0]
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/social-media/daily-reports', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setReports(response.data || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'reelsUploaded' || name === 'postersUploaded' || name === 'hoursWorked'
        ? parseInt(value) || 0
        : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post('http://localhost:5001/api/social-media/daily-reports', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage('Daily report submitted successfully!');
      setFormData({
        workedToday: 'yes',
        reelsUploaded: 0,
        postersUploaded: 0,
        performanceUpdated: 'no',
        hoursWorked: 8,
        summary: '',
        date: new Date().toISOString().split('T')[0]
      });

      setTimeout(() => {
        fetchReports();
        setMessage('');
      }, 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error submitting report');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div className="social-media-loading">Loading reports...</div>;
  }

  const todayReport = reports.find(r => r.date === new Date().toISOString().split('T')[0]);

  return (
    <div className="social-media-layout">
      <SocialMediaSidebar />
      <div className="social-media-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="social-media-area">
          <div className="report-container">
            <div className="report-header">
              <h1>📋 Daily Work Report</h1>
              <p>Log your daily social media team activities</p>
            </div>

            {message && (
              <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}

            {todayReport && (
              <div className="today-status">
                <div className="status-card">
                  <span className="status-icon">✅</span>
                  <div className="status-content">
                    <p className="status-label">Today's Report</p>
                    <p className="status-value">Already submitted</p>
                  </div>
                </div>
              </div>
            )}

            {/* Report Form */}
            <div className="report-card">
              <div className="card-header">
                <h2>📝 Submit Daily Report</h2>
              </div>

              <form onSubmit={handleSubmit} className="report-form">
                {/* Worked Today */}
                <div className="form-group">
                  <label>Did you work today? *</label>
                  <div className="radio-group">
                    <label className="radio-option">
                      <input
                        type="radio"
                        name="workedToday"
                        value="yes"
                        checked={formData.workedToday === 'yes'}
                        onChange={handleInputChange}
                      />
                      <span>Yes</span>
                    </label>
                    <label className="radio-option">
                      <input
                        type="radio"
                        name="workedToday"
                        value="no"
                        checked={formData.workedToday === 'no'}
                        onChange={handleInputChange}
                      />
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Content Uploaded */}
                <div className="form-row">
                  <div className="form-group">
                    <label>Reels Uploaded</label>
                    <input
                      type="number"
                      name="reelsUploaded"
                      value={formData.reelsUploaded}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>

                  <div className="form-group">
                    <label>Posters Uploaded</label>
                    <input
                      type="number"
                      name="postersUploaded"
                      value={formData.postersUploaded}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>

                  <div className="form-group">
                    <label>Hours Worked</label>
                    <input
                      type="number"
                      name="hoursWorked"
                      value={formData.hoursWorked}
                      onChange={handleInputChange}
                      min="0"
                      max="24"
                    />
                  </div>
                </div>

                {/* Performance Updated */}
                <div className="form-group">
                  <label>Performance Data Updated? *</label>
                  <div className="radio-group">
                    <label className="radio-option">
                      <input
                        type="radio"
                        name="performanceUpdated"
                        value="yes"
                        checked={formData.performanceUpdated === 'yes'}
                        onChange={handleInputChange}
                      />
                      <span>Yes</span>
                    </label>
                    <label className="radio-option">
                      <input
                        type="radio"
                        name="performanceUpdated"
                        value="no"
                        checked={formData.performanceUpdated === 'no'}
                        onChange={handleInputChange}
                      />
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Summary */}
                <div className="form-group">
                  <label>Work Summary</label>
                  <textarea
                    name="summary"
                    value={formData.summary}
                    onChange={handleInputChange}
                    placeholder="Describe what you accomplished today..."
                    rows="5"
                  />
                </div>

                {/* Date */}
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                </div>

                <button type="submit" className="btn-submit">📤 Submit Report</button>
              </form>
            </div>

            {/* Recent Reports */}
            <div className="report-card">
              <div className="card-header">
                <h2>📊 Recent Reports</h2>
              </div>

              <div className="reports-list">
                {reports.length > 0 ? (
                  reports.slice(0, 10).map((report, idx) => (
                    <div key={idx} className="report-item">
                      <div className="report-date">
                        <span className="date-icon">📅</span>
                        <span className="date-text">{report.date}</span>
                      </div>
                      <div className="report-details">
                        <div className="detail-row">
                          <span className="detail-label">Worked:</span>
                          <span className="detail-value">{report.workedToday === 'yes' ? '✅ Yes' : '❌ No'}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Content:</span>
                          <span className="detail-value">
                            🎥 {report.reelsUploaded} reels • 📸 {report.postersUploaded} posters
                          </span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Hours:</span>
                          <span className="detail-value">⏱️ {report.hoursWorked} hrs</span>
                        </div>
                      </div>
                      <div className="report-status">
                        {report.performanceUpdated === 'yes' ? (
                          <span className="status-badge updated">Performance Updated</span>
                        ) : (
                          <span className="status-badge pending">Pending Update</span>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-reports">
                    <p>📭 No reports yet</p>
                  </div>
                )}
              </div>
            </div>

            {/* Statistics */}
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon">📋</span>
                <div className="stat-content">
                  <p className="stat-label">Total Reports</p>
                  <p className="stat-value">{reports.length}</p>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">🎥</span>
                <div className="stat-content">
                  <p className="stat-label">Total Reels</p>
                  <p className="stat-value">{reports.reduce((sum, r) => sum + (r.reelsUploaded || 0), 0)}</p>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">📸</span>
                <div className="stat-content">
                  <p className="stat-label">Total Posters</p>
                  <p className="stat-value">{reports.reduce((sum, r) => sum + (r.postersUploaded || 0), 0)}</p>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon">⏱️</span>
                <div className="stat-content">
                  <p className="stat-label">Total Hours</p>
                  <p className="stat-value">{reports.reduce((sum, r) => sum + (r.hoursWorked || 0), 0)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DailyReportPage;
