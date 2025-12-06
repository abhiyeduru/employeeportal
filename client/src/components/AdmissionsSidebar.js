import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './AdmissionsSidebar.css';

function AdmissionsSidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/admissions' },
    { icon: '👥', label: 'Students', path: '/admissions/students' },
    { icon: '📞', label: 'Call Status', path: '/admissions/call-status' },
    { icon: '💰', label: 'Payments', path: '/admissions/payments' },
    { icon: '📝', label: 'Daily Report', path: '/admissions/daily-report' },
    { icon: '📋', label: 'Activity Logs', path: '/admissions/activity-logs' },
    { icon: '🔔', label: 'Notifications', path: '/admissions/notifications' },
    { icon: '⚙️', label: 'Settings', path: '/admissions/settings' }
  ];

  return (
    <div className={`admissions-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">📞</span>
          {!collapsed && <span className="logo-text">Admissions</span>}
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
          {!collapsed && <span className="badge-text">Ready to Call</span>}
        </div>
      </div>
    </div>
  );
}

export default AdmissionsSidebar;
