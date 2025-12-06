import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ProjectsPage.css';

function ProjectsPage({ user }) {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState({ 
    title: '', description: '', clientName: '', clientPhone: '', clientEmail: '', status: 'active', budget: '', advance: '', remaining: ''
  });
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/projects', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setProjects([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/projects', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Project created successfully');
      setFormData({ title: '', description: '', clientName: '', clientPhone: '', clientEmail: '', status: 'active', budget: '', advance: '', remaining: '' });
      setShowForm(false);
      fetchProjects();
    } catch (error) {
      setError('Error creating project');
    }
  };

  const filteredProjects = filterStatus === 'all' ? projects : projects.filter(p => p.status === filterStatus);

  const getStatusColor = (status) => {
    const colors = {
      active: '#0066cc',
      'in-progress': '#ffa500',
      pending: '#ff6600',
      completed: '#00cc00'
    };
    return colors[status] || '#999';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>💼 Projects Management</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ New Project'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="form-card">
          <div className="form-group">
            <label>Project Title *</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Client Name *</label>
            <input type="text" value={formData.clientName} onChange={(e) => setFormData({ ...formData, clientName: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Client Phone</label>
            <input type="tel" value={formData.clientPhone} onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Client Email</label>
            <input type="email" value={formData.clientEmail} onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Budget (₹)</label>
            <input type="number" value={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Advance Received (₹)</label>
            <input type="number" value={formData.advance} onChange={(e) => setFormData({ ...formData, advance: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
              <option value="active">Active</option>
              <option value="in-progress">In Progress</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className="form-group full-width">
            <label>Description</label>
            <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows="3" />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Create Project</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="filters-section">
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="filter-select">
          <option value="all">All Projects</option>
          <option value="active">Active</option>
          <option value="in-progress">In Progress</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="projects-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="status-badge" style={{ backgroundColor: getStatusColor(project.status) }}>{project.status}</span>
              </div>
              <div className="project-details">
                <div className="detail">
                  <span>👤 Client:</span>
                  <strong>{project.clientName || 'N/A'}</strong>
                </div>
                <div className="detail">
                  <span>💰 Budget:</span>
                  <strong>₹{project.budget || '0'}</strong>
                </div>
                <div className="detail">
                  <span>💳 Advance:</span>
                  <strong>₹{project.advance || '0'}</strong>
                </div>
                <div className="detail">
                  <span>⏳ Remaining:</span>
                  <strong>₹{(project.budget - project.advance) || '0'}</strong>
                </div>
              </div>
              <p className="description">{project.description}</p>
              <div className="project-actions">
                <button className="btn-icon" title="View">👁️</button>
                <button className="btn-icon" title="Edit">✏️</button>
                <button className="btn-icon" title="Files">📁</button>
                <button className="btn-icon btn-danger" title="Delete">🗑️</button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">No projects found</div>
        )}
      </div>
    </div>
  );
}

export default ProjectsPage;
