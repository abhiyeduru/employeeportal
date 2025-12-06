import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

function ProjectsDashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ clientName: '', description: '', timeline: '', agreementUrl: '' });
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, projectsRes] = await Promise.all([
        axios.get('http://localhost:5001/api/projects/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5001/api/projects', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setStats(statsRes.data);
      setProjects(projectsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/projects', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData({ clientName: '', description: '', timeline: '', agreementUrl: '' });
      setShowForm(false);
      fetchData();
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { label: 'Dashboard', path: '/projects' },
    { label: 'Projects', path: '/projects/list' },
    { label: 'Payments', path: '/projects/payments' }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar title="Projects Team" items={menuItems} />
      <div className="main-layout">
        <Header title="Projects Dashboard" user={user} onLogout={handleLogout} />
        <div className="content">
          {stats && (
            <div className="dashboard-grid">
              <div className="stat-card">
                <div className="stat-label">Active Projects</div>
                <div className="stat-value">{stats.activeProjects}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Completed Projects</div>
                <div className="stat-value">{stats.completedProjects}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Total Earnings</div>
                <div className="stat-value">${stats.totalEarnings}</div>
              </div>
            </div>
          )}

          <div className="card">
            <div className="card-title">
              Create Project
              <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                + New Project
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleCreateProject} className="project-form">
                <div className="form-group">
                  <label>Client Name</label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows="4"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Timeline</label>
                  <input
                    type="text"
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    placeholder="e.g., 30 days"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Agreement URL</label>
                  <input
                    type="url"
                    value={formData.agreementUrl}
                    onChange={(e) => setFormData({ ...formData, agreementUrl: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary">Create Project</button>
              </form>
            )}
          </div>

          <div className="card">
            <div className="card-title">Projects</div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Timeline</th>
                    <th>Status</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map(project => (
                    <tr key={project.id}>
                      <td>{project.clientName}</td>
                      <td>{project.timeline}</td>
                      <td>{project.status}</td>
                      <td>{new Date(project.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectsDashboard;
