import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import './Dashboard.css';

function AdminDashboard({ user }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [activityLogs, setActivityLogs] = useState([]);
  const [showCreateEmployee, setShowCreateEmployee] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({ email: '', password: '', name: '', role: '' });
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, employeesRes, logsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/admin/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5000/api/admin/employees', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5000/api/admin/activity-logs', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setStats(statsRes.data);
      setEmployees(employeesRes.data);
      setActivityLogs(logsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load dashboard data');
    }
  };

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await axios.post('http://localhost:5000/api/admin/create-employee', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess(`Employee ${formData.name} created successfully!`);
      setFormData({ email: '', password: '', name: '', role: '' });
      setShowCreateEmployee(false);
      setTimeout(() => fetchDashboardData(), 500);
    } catch (error) {
      setError(error.response?.data?.error || 'Error creating employee');
    }
  };

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/employees/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSuccess('Employee deleted successfully');
        fetchDashboardData();
      } catch (error) {
        setError('Error deleting employee');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { label: '📊 Dashboard', path: '/admin' },
    { label: '📞 Students', path: '/admin/students' },
    { label: '📝 Admissions', path: '/admin/admissions' },
    { label: '📊 Content', path: '/admin/content' },
    { label: '💼 Marketing', path: '/admin/marketing' },
    { label: '💼 Projects', path: '/admin/projects' },
    { label: '🎬 Social Media', path: '/admin/social-media' },
    { label: '📋 Activity Logs', path: '/admin/logs' },
    { label: '⚙️ Settings', path: '/admin/settings' }
  ];

  const roles = [
    { value: 'admissions', label: 'Admissions Team' },
    { value: 'content', label: 'Content Team' },
    { value: 'marketing', label: 'Marketing Team' },
    { value: 'projects', label: 'Projects Team' },
    { value: 'social-media', label: 'Social Media Team' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'students', label: 'Students', icon: '📞' },
    { id: 'admissions', label: 'Admissions', icon: '📝' },
    { id: 'content', label: 'Content', icon: '📊' },
    { id: 'marketing', label: 'Marketing', icon: '💼' },
    { id: 'projects', label: 'Projects', icon: '💼' },
    { id: 'social-media', label: 'Social Media', icon: '🎬' },
    { id: 'activity', label: 'Activity Logs', icon: '📋' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar title="Admin Panel" items={menuItems} />
      <div className="main-layout">
        <Header title="Admin Dashboard" user={user} onLogout={handleLogout} />
        <div className="content">
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {/* Tab Navigation */}
          <div className="admin-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && stats && (
            <div className="tab-content">
              <div className="dashboard-grid">
                <div className="stat-card">
                  <div className="stat-icon">📞</div>
                  <div className="stat-label">Total Students</div>
                  <div className="stat-value">{stats.totalStudents}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">👥</div>
                  <div className="stat-label">Total Employees</div>
                  <div className="stat-value">{stats.totalEmployees}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📞</div>
                  <div className="stat-label">Calls Today</div>
                  <div className="stat-value">{stats.callsToday}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💳</div>
                  <div className="stat-label">Payments Today</div>
                  <div className="stat-value">{stats.paymentsToday}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📊</div>
                  <div className="stat-label">Content Uploads</div>
                  <div className="stat-value">{stats.contentUploadsToday}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💼</div>
                  <div className="stat-label">Marketing Spend</div>
                  <div className="stat-value">${stats.marketingSpendToday}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💰</div>
                  <div className="stat-label">Projects Revenue</div>
                  <div className="stat-value">${stats.projectsRevenueToday}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🎬</div>
                  <div className="stat-label">Social Media Uploads</div>
                  <div className="stat-value">{stats.socialMediaUploadsToday}</div>
                </div>
              </div>
            </div>
          )}

          {/* Students Tab */}
          {activeTab === 'students' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <div className="card-title">📞 Students Management</div>
                </div>
                <div className="feature-description">
                  <p>Manage all student records, track enrollment, and monitor student activities.</p>
                  <ul>
                    <li>View all enrolled students</li>
                    <li>Track student progress</li>
                    <li>Manage student information</li>
                    <li>Monitor attendance</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Admissions Tab */}
          {activeTab === 'admissions' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <div className="card-title">📝 Admissions Management</div>
                </div>
                <div className="feature-description">
                  <p>Handle all admissions-related tasks and student applications.</p>
                  <ul>
                    <li>Review applications</li>
                    <li>Approve/Reject admissions</li>
                    <li>Track application status</li>
                    <li>Generate admission letters</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Content Tab */}
          {activeTab === 'content' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <div className="card-title">📊 Content Management</div>
                </div>
                <div className="feature-description">
                  <p>Manage educational content, courses, and learning materials.</p>
                  <ul>
                    <li>Upload course materials</li>
                    <li>Manage content library</li>
                    <li>Track content usage</li>
                    <li>Organize by categories</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Marketing Tab */}
          {activeTab === 'marketing' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <div className="card-title">💼 Marketing Management</div>
                </div>
                <div className="feature-description">
                  <p>Oversee marketing campaigns and promotional activities.</p>
                  <ul>
                    <li>Create marketing campaigns</li>
                    <li>Track campaign performance</li>
                    <li>Manage budget allocation</li>
                    <li>Monitor ROI metrics</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <div className="card-title">💼 Projects Management</div>
                </div>
                <div className="feature-description">
                  <p>Manage student projects and project submissions.</p>
                  <ul>
                    <li>Create project assignments</li>
                    <li>Track project submissions</li>
                    <li>Manage project deadlines</li>
                    <li>Review project deliverables</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Social Media Tab */}
          {activeTab === 'social-media' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <div className="card-title">🎬 Social Media Management</div>
                </div>
                <div className="feature-description">
                  <p>Manage social media content and engagement across platforms.</p>
                  <ul>
                    <li>Schedule posts</li>
                    <li>Track engagement metrics</li>
                    <li>Manage content calendar</li>
                    <li>Monitor social media analytics</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Activity Logs Tab */}
          {activeTab === 'activity' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-title">📋 Activity Logs</div>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activityLogs.length > 0 ? (
                        activityLogs.map(log => (
                          <tr key={log.id}>
                            <td><span className="log-type">{log.type}</span></td>
                            <td>{log.description}</td>
                            <td>{new Date(log.timestamp).toLocaleDateString()}</td>
                          </tr>
                        ))
                      ) : (
                        <tr><td colSpan="3" style={{ textAlign: 'center', padding: '20px' }}>No activity yet</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="tab-content">
              <div className="card">
                <div className="card-header">
                  <div className="card-title">⚙️ Settings & Employees</div>
                  <button className="btn btn-primary" onClick={() => setShowCreateEmployee(!showCreateEmployee)}>
                    {showCreateEmployee ? '✕ Cancel' : '+ Add Employee'}
                  </button>
                </div>

                {showCreateEmployee && (
                  <form onSubmit={handleCreateEmployee} className="employee-form">
                    <div className="form-group">
                      <label>Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@mentneo.com"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Password *</label>
                      <input
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Role *</label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        required
                      >
                        <option value="">Select Role</option>
                        {roles.map(role => (
                          <option key={role.value} value={role.value}>{role.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="btn btn-primary">Create Employee</button>
                      <button type="button" className="btn btn-secondary" onClick={() => setShowCreateEmployee(false)}>Cancel</button>
                    </div>
                  </form>
                )}

                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employees.length > 0 ? (
                        employees.map(emp => (
                          <tr key={emp.id}>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td><span className="role-badge">{emp.role}</span></td>
                            <td><span className={`status-badge ${emp.active ? 'active' : 'inactive'}`}>{emp.active ? 'Active' : 'Inactive'}</span></td>
                            <td>
                              <button className="btn-icon btn-danger" onClick={() => handleDeleteEmployee(emp.id)} title="Delete">🗑️</button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>No employees yet</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
