import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './ContentSidebar.css';

function ContentSidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/content' },
    { icon: '📤', label: 'Upload Content', path: '/content/upload' },
    { icon: '✍️', label: 'Text Editor', path: '/content/text-editor' },
    { icon: '📁', label: 'My Content', path: '/content/my-content' },
    { icon: '📋', label: 'Tasks', path: '/content/tasks' },
    { icon: '📝', label: 'Daily Report', path: '/content/daily-report' },
    { icon: '📊', label: 'Activity Logs', path: '/content/activity-logs' },
    { icon: '🔔', label: 'Notifications', path: '/content/notifications' },
    { icon: '⚙️', label: 'Settings', path: '/content/settings' }
  ];

  return (
    <div className={`content-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">📝</span>
          {!collapsed && <span className="logo-text">Content</span>}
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
          {!collapsed && <span className="badge-text">Creating Content</span>}
        </div>
      </div>
    </div>
  );
}

export default ContentSidebar;
