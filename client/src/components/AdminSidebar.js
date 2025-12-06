import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './AdminSidebar.css';

function AdminSidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/admin' },
    { icon: '👥', label: 'Employees', path: '/admin/employees' },
    { icon: '👨‍🎓', label: 'Students', path: '/admin/students' },
    { icon: '📞', label: 'Admissions', path: '/admin/admissions' },
    { icon: '📝', label: 'Content', path: '/admin/content' },
    { icon: '📊', label: 'Marketing', path: '/admin/marketing' },
    { icon: '💼', label: 'Projects', path: '/admin/projects' },
    { icon: '🎬', label: 'Social Media', path: '/admin/social-media' },
    { icon: '📋', label: 'Activity Logs', path: '/admin/activity-logs' },
    { icon: '⚙️', label: 'Settings', path: '/admin/settings' }
  ];

  return (
    <div className={`admin-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">🚀</span>
          {!collapsed && <span className="logo-text">Mentneo</span>}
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
          {!collapsed && <span className="badge-text">System Online</span>}
        </div>
      </div>
    </div>
  );
}

export default AdminSidebar;
