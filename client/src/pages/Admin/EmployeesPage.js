import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';
import './EmployeesPage.css';

function EmployeesPage({ user }) {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: '' });
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const roles = [
    { value: 'admissions', label: 'Admissions Team', icon: '📞' },
    { value: 'content', label: 'Content Team', icon: '📝' },
    { value: 'marketing', label: 'Marketing Team', icon: '📊' },
    { value: 'projects', label: 'Projects Team', icon: '💼' },
    { value: 'social-media', label: 'Social Media Team', icon: '🎬' }
  ];

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/admin/employees', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(response.data);
    } catch (error) {
      setError('Failed to load employees');
    }
  };

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await axios.post('http://localhost:5001/api/admin/create-employee', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess(`✅ ${formData.name} added to ${formData.role} team!`);
      setFormData({ name: '', email: '', password: '', role: '' });
      setShowForm(false);
      setTimeout(() => fetchEmployees(), 500);
    } catch (error) {
      setError(error.response?.data?.error || 'Error creating employee');
    }
  };

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure? This action cannot be undone.')) {
      try {
        await axios.delete(`http://localhost:5001/api/admin/employees/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSuccess('Employee removed successfully');
        fetchEmployees();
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

  const getRoleInfo = (roleValue) => {
    return roles.find(r => r.value === roleValue);
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="admin-content">
          <div className="page-header">
            <div>
              <h1>👥 Employee Management</h1>
              <p>Manage your team members and their roles</p>
            </div>
            <button 
              className="btn-primary-large"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? '✕ Cancel' : '+ Add Employee'}
            </button>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {showForm && (
            <div className="admin-card form-card">
              <h2>Create New Employee</h2>
              <form onSubmit={handleCreateEmployee} className="employee-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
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
                </div>

                <div className="form-row">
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
                      <option value="">Select a role</option>
                      {roles.map(role => (
                        <option key={role.value} value={role.value}>
                          {role.icon} {role.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-primary">Create Employee</button>
                  <button 
                    type="button" 
                    className="btn-secondary"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="admin-card">
            <div className="card-header">
              <h2>All Employees ({employees.length})</h2>
              <div className="filter-group">
                <select className="filter-select">
                  <option>All Roles</option>
                  {roles.map(role => (
                    <option key={role.value} value={role.value}>{role.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="table-wrapper">
              <table className="employees-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.length > 0 ? (
                    employees.map(emp => {
                      const roleInfo = getRoleInfo(emp.role);
                      return (
                        <tr key={emp.id}>
                          <td>
                            <div className="employee-name">
                              <div className="avatar">{emp.name.charAt(0)}</div>
                              <span>{emp.name}</span>
                            </div>
                          </td>
                          <td>{emp.email}</td>
                          <td>
                            <span className="role-badge">
                              {roleInfo?.icon} {roleInfo?.label}
                            </span>
                          </td>
                          <td>{new Date(emp.createdAt).toLocaleDateString()}</td>
                          <td>
                            <span className={`status-badge ${emp.active ? 'active' : 'inactive'}`}>
                              {emp.active ? '🟢 Active' : '🔴 Inactive'}
                            </span>
                          </td>
                          <td>
                            <div className="action-buttons">
                              <button className="btn-icon edit-btn" title="Edit">✏️</button>
                              <button 
                                className="btn-icon delete-btn"
                                onClick={() => handleDeleteEmployee(emp.id)}
                                title="Delete"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="6" className="empty-state">
                        <p>No employees yet. Create one to get started!</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeesPage;
