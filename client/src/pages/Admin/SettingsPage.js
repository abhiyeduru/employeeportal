import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SettingsPage.css';

function SettingsPage({ user }) {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({ email: '', password: '', name: '', role: '' });
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/employees', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(res.data);
    } catch (error) {
      setError('Failed to load employees');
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
      setShowForm(false);
      setTimeout(() => fetchEmployees(), 500);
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
        fetchEmployees();
      } catch (error) {
        setError('Error deleting employee');
      }
    }
  };

  const roles = [
    { value: 'admissions', label: 'Admissions Team' },
    { value: 'content', label: 'Content Team' },
    { value: 'marketing', label: 'Marketing Team' },
    { value: 'projects', label: 'Projects Team' },
    { value: 'social-media', label: 'Social Media Team' }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>⚙️ Settings & Employees</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Employee'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <form onSubmit={handleCreateEmployee} className="form-card">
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
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="card">
        <div className="card-title">Team Members</div>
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

      <div className="settings-section">
        <h2>System Settings</h2>
        <div className="settings-grid">
          <div className="setting-item">
            <h3>📧 Email Notifications</h3>
            <p>Manage email notification preferences</p>
            <button className="btn btn-secondary">Configure</button>
          </div>
          <div className="setting-item">
            <h3>🔐 Security</h3>
            <p>Update security settings and permissions</p>
            <button className="btn btn-secondary">Configure</button>
          </div>
          <div className="setting-item">
            <h3>📊 Reports</h3>
            <p>Configure automated reports</p>
            <button className="btn btn-secondary">Configure</button>
          </div>
          <div className="setting-item">
            <h3>🌐 API Keys</h3>
            <p>Manage API keys and integrations</p>
            <button className="btn btn-secondary">Configure</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
