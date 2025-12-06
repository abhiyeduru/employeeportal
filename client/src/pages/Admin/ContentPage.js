import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ContentPage.css';

function ContentPage({ user }) {
  const [employees, setEmployees] = useState([]);
  const [content, setContent] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', role: 'content' });
  const [contentFilter, setContentFilter] = useState('all');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchEmployees();
    fetchContent();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/employees', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(Array.isArray(res.data) ? res.data.filter(e => e.role === 'content') : []);
    } catch (error) {
      console.error('Error fetching employees:', error);
      setEmployees([]);
    }
  };

  const fetchContent = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/content', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContent(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error fetching content:', error);
      setContent([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/create-employee', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Content team member added');
      setFormData({ name: '', email: '', phone: '', role: 'content' });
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

  const contentTypes = {
    text: '📄',
    image: '🖼️',
    document: '📑',
    banner: '🎨',
    poster: '📋',
    blog: '📝'
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>📊 Content Team Management</h1>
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
                <th>Work Activity</th>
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
                    <td><strong>24</strong></td>
                    <td>
                      <div className="activity-info">
                        <span>✅ Worked today</span>
                        <span>📊 8 tasks completed</span>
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
        <div className="card-title">📁 Content Uploads</div>
        <div className="filter-bar">
          <select value={contentFilter} onChange={(e) => setContentFilter(e.target.value)} className="filter-select">
            <option value="all">All Types</option>
            <option value="text">Text</option>
            <option value="image">Images</option>
            <option value="document">Documents</option>
            <option value="banner">Banners</option>
            <option value="poster">Posters</option>
            <option value="blog">Blog</option>
          </select>
        </div>
        <div className="content-grid">
          {content.length > 0 ? (
            content.map(item => (
              <div key={item.id} className="content-card">
                <div className="content-type">{contentTypes[item.type] || '📄'}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="content-meta">
                  <small>📅 {new Date(item.createdAt).toLocaleDateString()}</small>
                  <small>👤 {item.uploadedBy || 'Admin'}</small>
                </div>
                <div className="content-actions">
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
        <div className="card-title">📊 Daily Work Reports</div>
        <div className="reports-grid">
          <div className="report-item">
            <h4>Today's Summary</h4>
            <p>Content uploaded: <strong>5</strong></p>
            <p>Tasks completed: <strong>12</strong></p>
            <p>Time spent: <strong>7.5 hours</strong></p>
          </div>
          <div className="report-item">
            <h4>Pending Tasks</h4>
            <p>Pending approvals: <strong>3</strong></p>
            <p>In review: <strong>2</strong></p>
            <p>Scheduled: <strong>4</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContentPage;
