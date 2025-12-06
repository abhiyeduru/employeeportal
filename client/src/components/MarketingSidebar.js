import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './MarketingSidebar.css';

function MarketingSidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/marketing' },
    { icon: '📢', label: 'Campaigns', path: '/marketing/campaigns' },
    { icon: '📈', label: 'Analytics', path: '/marketing/analytics' },
    { icon: '💰', label: 'Spending', path: '/marketing/spending' },
    { icon: '🎯', label: 'Leads', path: '/marketing/leads' },
    { icon: '📋', label: 'Reports', path: '/marketing/reports' },
    { icon: '📊', label: 'Activity Logs', path: '/marketing/activity-logs' },
    { icon: '⚙️', label: 'Settings', path: '/marketing/settings' }
  ];

  return (
    <div className={`marketing-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">📊</span>
          {!collapsed && <span className="logo-text">Marketing</span>}
        </div>
        <button 
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            title={collapsed ? item.label : ''}
          >
            <span className="nav-icon">{item.icon}</span>
            {!collapsed && <span className="nav-label">{item.label}</span>}
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="footer-badge">
          <span className="badge-dot">🟢</span>
          {!collapsed && <span className="badge-text">Campaigning</span>}
        </div>
      </div>
    </div>
  );
}

export default MarketingSidebar;
