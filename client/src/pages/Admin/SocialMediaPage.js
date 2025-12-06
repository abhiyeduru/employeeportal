import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SocialMediaPage.css';

function SocialMediaPage({ user }) {
  const [employees, setEmployees] = useState([]);
  const [media, setMedia] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', role: 'social-media' });
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchEmployees();
    fetchMedia();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/employees', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(Array.isArray(res.data) ? res.data.filter(e => e.role === 'social-media') : []);
    } catch (error) {
      console.error('Error fetching employees:', error);
      setEmployees([]);
    }
  };

  const fetchMedia = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/social-media', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMedia(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error fetching social media content:', error);
      setMedia([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/create-employee', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Social media member added');
      setFormData({ name: '', email: '', phone: '', role: 'social-media' });
      setShowForm(false);
      fetchEmployees();
    } catch (error) {
      setError('Error adding member');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this member?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/employees/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSuccess('Member deleted');
        fetchEmployees();
      } catch (error) {
        setError('Error deleting member');
      }
    }
  };

  const platformIcons = {
    instagram: '📸',
    youtube: '📺',
    facebook: '👍',
    linkedin: '💼',
    tiktok: '🎵'
  };

  const filteredMedia = filterPlatform === 'all' ? media : media.filter(m => m.platform === filterPlatform);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🎬 Social Media Team Management</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Member'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="form-card">
          <div className="form-group">
            <label>Name *</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Add Member</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="card">
        <div className="card-title">👥 Team Members</div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Upload Count</th>
                <th>Activity Logs</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.length > 0 ? (
                employees.map(emp => (
                  <tr key={emp.id}>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone || '-'}</td>
                    <td><strong>18</strong></td>
                    <td>
                      <div className="activity-info">
                        <span>🎬 12 reels</span>
                        <span>📋 6 posters</span>
                      </div>
                    </td>
                    <td>
                      <button className="btn-icon" title="View">👁️</button>
                      <button className="btn-icon" title="Edit">✏️</button>
                      <button className="btn-icon btn-danger" onClick={() => handleDelete(emp.id)} title="Delete">🗑️</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>No team members yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-title">🎬 Reels Management</div>
        <div className="filter-bar">
          <select value={filterPlatform} onChange={(e) => setFilterPlatform(e.target.value)} className="filter-select">
            <option value="all">All Platforms</option>
            <option value="instagram">Instagram</option>
            <option value="youtube">YouTube Shorts</option>
            <option value="facebook">Facebook</option>
            <option value="linkedin">LinkedIn</option>
            <option value="tiktok">TikTok</option>
          </select>
        </div>
        <div className="media-grid">
          {filteredMedia.length > 0 ? (
            filteredMedia.map(item => (
              <div key={item.id} className="media-card">
                <div className="platform-badge">{platformIcons[item.platform] || '📱'} {item.platform}</div>
                <div className="media-content">
                  <p>{item.content}</p>
                </div>
                <div className="media-stats">
                  <span>❤️ 245</span>
                  <span>💬 32</span>
                  <span>↗️ 18</span>
                  <span>👁️ 1.2K</span>
                </div>
                <div className="media-actions">
                  <button className="btn-icon" title="Preview">👁️</button>
                  <button className="btn-icon" title="Download">⬇️</button>
                  <button className="btn-icon btn-danger" title="Delete">🗑️</button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">No content yet</div>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-title">📊 Performance Analytics</div>
        <div className="analytics-grid">
          <div className="analytics-item">
            <h4>📈 Engagement Rate</h4>
            <p className="big-stat">8.5%</p>
            <p>↑ 2.3% from last week</p>
          </div>
          <div className="analytics-item">
            <h4>👁️ Total Reach</h4>
            <p className="big-stat">45.2K</p>
            <p>↑ 12% from last week</p>
          </div>
          <div className="analytics-item">
            <h4>❤️ Total Likes</h4>
            <p className="big-stat">3.8K</p>
            <p>↑ 18% from last week</p>
          </div>
          <div className="analytics-item">
            <h4>💬 Total Comments</h4>
            <p className="big-stat">542</p>
            <p>↑ 8% from last week</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">📋 Daily Work Reports</div>
        <div className="reports-grid">
          <div className="report-item">
            <h4>Today's Uploads</h4>
            <p>Reels: <strong>3</strong></p>
            <p>Posters: <strong>2</strong></p>
            <p>Total: <strong>5</strong></p>
          </div>
          <div className="report-item">
            <h4>Creative Library</h4>
            <p>Reels: <strong>48</strong></p>
            <p>Posters: <strong>32</strong></p>
            <p>Thumbnails: <strong>25</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SocialMediaPage;
