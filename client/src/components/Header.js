import React from 'react';

function Header({ title, user, onLogout }) {
  return (
    <div className="header">
      <div className="header-title">{title}</div>
      <div className="user-info">
        <span>{user?.name}</span>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Header;
