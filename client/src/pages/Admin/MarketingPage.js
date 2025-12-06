import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './MarketingPage.css';

function MarketingPage({ user }) {
  const [employees, setEmployees] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', role: 'marketing' });
  const [stats, setStats] = useState({ totalSpend: 0, leadsGenerated: 0, avgROI: 0 });
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchEmployees();
    fetchCampaigns();
    fetchStats();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/employees', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(Array.isArray(res.data) ? res.data.filter(e => e.role === 'marketing') : []);
    } catch (error) {
      console.error('Error fetching employees:', error);
      setEmployees([]);
    }
  };

  const fetchCampaigns = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/marketing', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCampaigns(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error fetching campaigns:', error);
      setCampaigns([]);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats({
        totalSpend: res.data.marketingSpendToday,
        leadsGenerated: Math.floor(Math.random() * 50),
        avgROI: Math.floor(Math.random() * 300)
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
      setSuccess('Marketing member added');
      setFormData({ name: '', email: '', phone: '', role: 'marketing' });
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

  const platforms = {
    meta: '📘',
    google: '🔍',
    youtube: '📺',
    instagram: '📸',
    linkedin: '💼'
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>💼 Marketing Team Management</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Member'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-label">Total Spend</div>
          <div className="stat-value">₹{stats.totalSpend}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-label">Leads Generated</div>
          <div className="stat-value">{stats.leadsGenerated}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-label">Avg ROI</div>
          <div className="stat-value">{stats.avgROI}%</div>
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
                <th>Daily Activity</th>
                <th>Spending Added</th>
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
                    <td>
                      <div className="activity-info">
                        <span>📋 5 campaigns</span>
                        <span>📊 12 updates</span>
                      </div>
                    </td>
                    <td>₹5,000</td>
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
        <div className="card-title">📊 Campaign Monitoring</div>
        <div className="campaigns-grid">
          {campaigns.length > 0 ? (
            campaigns.map(campaign => (
              <div key={campaign.id} className="campaign-card">
                <h3>{campaign.campaign}</h3>
                <div className="campaign-details">
                  <div className="detail-row">
                    <span>Platform:</span>
                    <strong>Meta Ads</strong>
                  </div>
                  <div className="detail-row">
                    <span>Budget:</span>
                    <strong>₹{campaign.budget}</strong>
                  </div>
                  <div className="detail-row">
                    <span>Spent:</span>
                    <strong>₹{Math.floor(campaign.budget * 0.65)}</strong>
                  </div>
                  <div className="detail-row">
                    <span>Leads:</span>
                    <strong>24</strong>
                  </div>
                  <div className="detail-row">
                    <span>ROI:</span>
                    <strong>245%</strong>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">No campaigns yet</div>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-title">💰 Spending Reports</div>
        <div className="reports-grid">
          <div className="report-item">
            <h4>Daily Spending</h4>
            <p>Today: <strong>₹{stats.totalSpend}</strong></p>
            <p>This week: <strong>₹{stats.totalSpend * 7}</strong></p>
            <p>This month: <strong>₹{stats.totalSpend * 30}</strong></p>
          </div>
          <div className="report-item">
            <h4>Platform Breakdown</h4>
            <p>Meta: <strong>40%</strong></p>
            <p>Google: <strong>35%</strong></p>
            <p>YouTube: <strong>25%</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarketingPage;
