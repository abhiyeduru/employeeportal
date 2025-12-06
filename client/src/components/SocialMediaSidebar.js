import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './SocialMediaSidebar.css';

function SocialMediaSidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/social-media' },
    { icon: '🎥', label: 'Upload Reel', path: '/social-media/upload-reel' },
    { icon: '📸', label: 'Upload Poster', path: '/social-media/upload-poster' },
    { icon: '📁', label: 'All Uploads', path: '/social-media/content' },
    { icon: '📈', label: 'Performance', path: '/social-media/performance' },
    { icon: '📚', label: 'Creative Library', path: '/social-media/library' },
    { icon: '📋', label: 'Daily Report', path: '/social-media/daily-report' },
    { icon: '📊', label: 'Activity Logs', path: '/social-media/activity-logs' },
    { icon: '🔔', label: 'Notifications', path: '/social-media/notifications' },
    { icon: '⚙️', label: 'Settings', path: '/social-media/settings' }
  ];

  return (
    <div className={`social-media-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">🎬</span>
          {!collapsed && <span className="logo-text">Social Media</span>}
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
          {!collapsed && <span className="badge-text">Creating</span>}
        </div>
      </div>
    </div>
  );
}

export default SocialMediaSidebar;
