import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import MarketingSidebar from '../../components/MarketingSidebar';
import AdminHeader from '../../components/AdminHeader';
import StatsCard from '../../components/StatsCard';
import ActivityChart from '../../components/ActivityChart';
import './MarketingDashboard.css';

function MarketingDashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, campaignsRes] = await Promise.all([
        axios.get('http://localhost:5001/api/marketing/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: {
          campaignsToday: 3,
          totalSpent: 5200,
          costPerLead: 45,
          leadsGenerated: 115,
          metaSpend: 2500,
          googleSpend: 1800
        }})),
        axios.get('http://localhost:5001/api/marketing', {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => ({ data: [] }))
      ]);

      setStats(statsRes.data);
      setCampaigns(campaignsRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      setStats({
        campaignsToday: 0,
        totalSpent: 0,
        costPerLead: 0,
        leadsGenerated: 0,
        metaSpend: 0,
        googleSpend: 0
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div className="marketing-loading">Loading dashboard...</div>;
  }

  return (
    <div className="marketing-layout">
      <MarketingSidebar />
      <div className="marketing-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="marketing-area">
          {/* Hero Section */}
          <div className="marketing-hero">
            <h1>Welcome back, {user?.name}! 📊</h1>
            <p>Track your campaigns, spending, and lead generation</p>
          </div>

          {/* Stats Grid */}
          {stats && (
            <div className="stats-grid">
              <StatsCard 
                icon="📢" 
                label="Campaigns Today" 
                value={stats.campaignsToday}
                trend="+3"
              />
              <StatsCard 
                icon="💰" 
                label="Total Spent" 
                value={`$${stats.totalSpent}`}
                trend="+$1,200"
              />
              <StatsCard 
                icon="🎯" 
                label="Cost Per Lead" 
                value={`$${stats.costPerLead}`}
                trend="-$2.50"
              />
              <StatsCard 
                icon="📈" 
                label="Leads Generated" 
                value={stats.leadsGenerated || 0}
                trend="+45"
              />
              <StatsCard 
                icon="📱" 
                label="Meta Spend" 
                value={`$${stats.metaSpend || 0}`}
                trend="+$500"
              />
              <StatsCard 
                icon="🔍" 
                label="Google Ads Spend" 
                value={`$${stats.googleSpend || 0}`}
                trend="+$300"
              />
            </div>
          )}

          {/* Charts Section */}
          <div className="charts-section">
            <ActivityChart title="Daily Campaign Activity" />
            <ActivityChart title="Spending Trend" />
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <button className="action-btn primary" onClick={() => navigate('/marketing/create-campaign')}>
              <span className="action-icon">📢</span>
              <span>Create Campaign</span>
            </button>
            <button className="action-btn secondary" onClick={() => navigate('/marketing/campaigns')}>
              <span className="action-icon">📋</span>
              <span>View Campaigns</span>
            </button>
            <button className="action-btn secondary">
              <span className="action-icon">📊</span>
              <span>Analytics</span>
            </button>
            <button className="action-btn secondary">
              <span className="action-icon">📈</span>
              <span>Reports</span>
            </button>
          </div>

          {/* Recent Campaigns */}
          <div className="marketing-card">
            <div className="card-header">
              <h2>📢 Recent Campaigns</h2>
              <a href="/marketing/campaigns" className="view-all">View All →</a>
            </div>
            <div className="campaigns-list">
              {campaigns.slice(0, 5).map(campaign => (
                <div key={campaign.id} className="campaign-item">
                  <div className="campaign-info">
                    <p className="campaign-title">{campaign.platform}</p>
                    <p className="campaign-details">${campaign.spending} • {campaign.leadsCount} leads</p>
                  </div>
                  <div className="campaign-status">
                    <span className="status-badge">{campaign.platform}</span>
                  </div>
                  <button className="btn-icon">→</button>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="marketing-card">
            <div className="card-header">
              <h2>📊 Performance Metrics</h2>
            </div>
            <div className="metrics-grid">
              <div className="metric-item">
                <span className="metric-label">ROI</span>
                <span className="metric-value">245%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Conversion Rate</span>
                <span className="metric-value">3.2%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Avg CPC</span>
                <span className="metric-value">$0.85</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Impressions</span>
                <span className="metric-value">125K</span>
              </div>
            </div>
          </div>

          {/* Platform Breakdown */}
          <div className="marketing-card">
            <div className="card-header">
              <h2>🎯 Platform Breakdown</h2>
            </div>
            <div className="platform-breakdown">
              <div className="platform-item">
                <span className="platform-name">📱 Meta (Facebook/Instagram)</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '45%' }}></div>
                </div>
                <span className="platform-percent">45%</span>
              </div>
              <div className="platform-item">
                <span className="platform-name">🔍 Google Ads</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '35%' }}></div>
                </div>
                <span className="platform-percent">35%</span>
              </div>
              <div className="platform-item">
                <span className="platform-name">📺 YouTube Ads</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '20%' }}></div>
                </div>
                <span className="platform-percent">20%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarketingDashboard;
