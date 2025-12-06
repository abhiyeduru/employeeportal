import React, { useState } from 'react';
import './AdminHeader.css';

function AdminHeader({ user, onLogout }) {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div className="admin-header">
      <div className="header-left">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input 
            type="text" 
            placeholder="Search employees, students, activities..." 
            className="search-input"
          />
        </div>
      </div>

      <div className="header-right">
        <button className="header-btn notification-btn">
          <span className="notification-icon">🔔</span>
          <span className="notification-badge">3</span>
        </button>

        <div className="profile-section">
          <button 
            className="profile-btn"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="profile-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <p className="profile-name">{user?.name}</p>
              <p className="profile-role">Admin</p>
            </div>
            <span className="dropdown-icon">▼</span>
          </button>

          {showProfile && (
            <div className="profile-dropdown">
              <a href="/admin/settings" className="dropdown-item">
                <span>⚙️</span> Settings
              </a>
              <a href="/admin/profile" className="dropdown-item">
                <span>👤</span> Profile
              </a>
              <div className="dropdown-divider"></div>
              <button 
                className="dropdown-item logout-item"
                onClick={onLogout}
              >
                <span>🚪</span> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminHeader;
