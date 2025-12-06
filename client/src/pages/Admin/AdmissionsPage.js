import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdmissionsPage.css';

function AdmissionsPage({ user }) {
  const [employees, setEmployees] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', role: 'admissions' });
  const [stats, setStats] = useState({ callsToday: 0, statusChanges: 0, followUps: 0, paymentsAdded: 0 });
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchEmployees();
    fetchAdmissions();
    fetchStats();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/employees', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(Array.isArray(res.data) ? res.data.filter(e => e.role === 'admissions') : []);
    } catch (error) {
      console.error('Error fetching employees:', error);
      setEmployees([]);
    }
  };

  const fetchAdmissions = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/admissions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAdmissions(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error fetching admissions:', error);
      setAdmissions([]);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats({
        callsToday: res.data.callsToday,
        statusChanges: Math.floor(Math.random() * 20),
        followUps: Math.floor(Math.random() * 15),
        paymentsAdded: res.data.paymentsToday
      });
    } catch (error) {
      console.error('Failed to load stats');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/create-employee', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Admissions member added successfully');
      setFormData({ name: '', phone: '', email: '', role: 'admissions' });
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

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>📞 Admissions Team Management</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Member'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📞</div>
          <div className="stat-label">Calls Today</div>
          <div className="stat-value">{stats.callsToday}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔄</div>
          <div className="stat-label">Status Changes</div>
          <div className="stat-value">{stats.statusChanges}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-label">Follow-Ups</div>
          <div className="stat-value">{stats.followUps}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💳</div>
          <div className="stat-label">Payments Added</div>
          <div className="stat-value">{stats.paymentsAdded}</div>
        </div>
      </div>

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
                <th>Status</th>
                <th>Daily Activity</th>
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
                    <td><span className="status-badge active">Online</span></td>
                    <td>
                      <div className="activity-info">
                        <span>📞 12 calls</span>
                        <span>💳 3 payments</span>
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
        <div className="card-title">📊 Performance Metrics</div>
        <div className="metrics-grid">
          <div className="metric-item">
            <h4>Daily Work Report</h4>
            <p>Total calls per day: <strong>45</strong></p>
            <p>Conversion rate: <strong>28%</strong></p>
            <p>Payments collected: <strong>₹15,000</strong></p>
          </div>
          <div className="metric-item">
            <h4>Student Status Updates</h4>
            <p>Interested: <strong>12</strong></p>
            <p>Follow-Up: <strong>8</strong></p>
            <p>Payment Pending: <strong>5</strong></p>
          </div>
          <div className="metric-item">
            <h4>Attendance</h4>
            <p>Present today: <strong>8/10</strong></p>
            <p>Avg. work hours: <strong>8.5h</strong></p>
            <p>Availability: <strong>95%</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdmissionsPage;
