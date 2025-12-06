import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProjectsSidebar from '../../components/ProjectsSidebar';
import AdminHeader from '../../components/AdminHeader';
import './ProjectsListPage.css';

function ProjectsListPage({ user }) {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const statuses = [
    { value: 'all', label: 'All Projects' },
    { value: 'active', label: '🟢 Active' },
    { value: 'pending', label: '⏳ Pending' },
    { value: 'completed', label: '✅ Completed' },
    { value: 'payment-pending', label: '💰 Payment Pending' },
    { value: 'payment-completed', label: '✅ Payment Completed' }
  ];

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [projects, searchTerm, filterStatus]);

  const fetchProjects = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/projects', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProjects = () => {
    let filtered = projects;

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(p => p.status?.toLowerCase() === filterStatus);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.clientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProjects(filtered);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleProjectClick = (projectId) => {
    navigate(`/projects/details/${projectId}`);
  };

  if (loading) {
    return <div className="projects-loading">Loading projects...</div>;
  }

  return (
    <div className="projects-layout">
      <ProjectsSidebar />
      <div className="projects-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="projects-area">
          <div className="page-header">
            <div>
              <h1>💼 All Projects</h1>
              <p>Manage and track all your projects</p>
            </div>
            <div className="header-stats">
              <span className="stat-badge">{projects.length} Total</span>
              <span className="stat-badge">{filteredProjects.length} Filtered</span>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="search-filter-section">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by project name or client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-group">
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="filter-select"
              >
                {statuses.map(status => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Projects Table */}
          <div className="projects-card">
            <div className="table-wrapper">
              <table className="projects-table">
                <thead>
                  <tr>
                    <th>Project Name</th>
                    <th>Client</th>
                    <th>Status</th>
                    <th>Start → End</th>
                    <th>Total Cost</th>
                    <th>Payments</th>
                    <th>Last Updated</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProjects.length > 0 ? (
                    filteredProjects.map(project => (
                      <tr key={project.id} onClick={() => handleProjectClick(project.id)}>
                        <td>
                          <div className="project-name-cell">
                            <span className="project-icon">💼</span>
                            <span>{project.clientName}</span>
                          </div>
                        </td>
                        <td>{project.clientName}</td>
                        <td>
                          <span className={`status-badge ${project.status?.toLowerCase()}`}>
                            {project.status || 'Active'}
                          </span>
                        </td>
                        <td>
                          {new Date(project.startDate).toLocaleDateString()} → {new Date(project.endDate).toLocaleDateString()}
                        </td>
                        <td>${project.totalCost || 0}</td>
                        <td>
                          <span className="payment-status">
                            {project.paymentStatus || 'Pending'}
                          </span>
                        </td>
                        <td>{new Date(project.updatedAt).toLocaleDateString()}</td>
                        <td>
                          <button className="btn-icon" title="View Details">👁️</button>
                          <button className="btn-icon" title="Edit">✏️</button>
                          <button className="btn-icon" title="Delete">🗑️</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="empty-state">
                        <p>No projects found matching your criteria</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Stats Summary */}
          <div className="stats-summary">
            <div className="summary-item">
              <span className="summary-label">Active</span>
              <span className="summary-value">{projects.filter(p => p.status === 'Active').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Pending</span>
              <span className="summary-value">{projects.filter(p => p.status === 'Pending').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Completed</span>
              <span className="summary-value">{projects.filter(p => p.status === 'Completed').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Total Revenue</span>
              <span className="summary-value">${projects.reduce((sum, p) => sum + (p.totalCost || 0), 0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectsListPage;
