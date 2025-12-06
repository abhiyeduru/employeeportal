import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

function MarketingDashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ platform: '', spending: '', leadsCount: '', description: '' });
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, campaignsRes] = await Promise.all([
        axios.get('http://localhost:5001/api/marketing/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5001/api/marketing', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setStats(statsRes.data);
      setCampaigns(campaignsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleCreateCampaign = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/marketing/campaign', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData({ platform: '', spending: '', leadsCount: '', description: '' });
      setShowForm(false);
      fetchData();
    } catch (error) {
      console.error('Error creating campaign:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { label: 'Dashboard', path: '/marketing' },
    { label: 'Campaigns', path: '/marketing/campaigns' },
    { label: 'Analytics', path: '/marketing/analytics' }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar title="Marketing Team" items={menuItems} />
      <div className="main-layout">
        <Header title="Marketing Dashboard" user={user} onLogout={handleLogout} />
        <div className="content">
          {stats && (
            <div className="dashboard-grid">
              <div className="stat-card">
                <div className="stat-label">Campaigns Today</div>
                <div className="stat-value">{stats.campaignsToday}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Total Spent</div>
                <div className="stat-value">${stats.totalSpent}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Cost Per Lead</div>
                <div className="stat-value">${stats.costPerLead}</div>
              </div>
            </div>
          )}

          <div className="card">
            <div className="card-title">
              Create Campaign
              <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                + New Campaign
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleCreateCampaign} className="campaign-form">
                <div className="form-group">
                  <label>Platform</label>
                  <select
                    value={formData.platform}
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                    required
                  >
                    <option value="">Select Platform</option>
                    <option value="Meta">Meta (Facebook/Instagram)</option>
                    <option value="Google">Google Ads</option>
                    <option value="YouTube">YouTube Ads</option>
                    <option value="LinkedIn">LinkedIn</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Spending ($)</label>
                  <input
                    type="number"
                    value={formData.spending}
                    onChange={(e) => setFormData({ ...formData, spending: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Leads Count</label>
                  <input
                    type="number"
                    value={formData.leadsCount}
                    onChange={(e) => setFormData({ ...formData, leadsCount: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows="4"
                  />
                </div>
                <button type="submit" className="btn btn-primary">Create Campaign</button>
              </form>
            )}
          </div>

          <div className="card">
            <div className="card-title">Recent Campaigns</div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Platform</th>
                    <th>Spending</th>
                    <th>Leads</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map(campaign => (
                    <tr key={campaign.id}>
                      <td>{campaign.platform}</td>
                      <td>${campaign.spending}</td>
                      <td>{campaign.leadsCount}</td>
                      <td>{new Date(campaign.createdAt).toLocaleDateString()}</td>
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

export default MarketingDashboard;
