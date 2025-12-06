import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './ProjectsSidebar.css';

function ProjectsSidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/projects' },
    { icon: '💼', label: 'Projects', path: '/projects/list' },
    { icon: '💰', label: 'Payments', path: '/projects/payments' },
    { icon: '📋', label: 'Clients', path: '/projects/clients' },
    { icon: '📄', label: 'Agreements', path: '/projects/agreements' },
    { icon: '📈', label: 'Reports', path: '/projects/reports' },
    { icon: '📊', label: 'Activity Logs', path: '/projects/activity-logs' },
    { icon: '⚙️', label: 'Settings', path: '/projects/settings' }
  ];

  return (
    <div className={`projects-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">💼</span>
          {!collapsed && <span className="logo-text">Projects</span>}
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
          {!collapsed && <span className="badge-text">Managing</span>}
        </div>
      </div>
    </div>
  );
}

export default ProjectsSidebar;
