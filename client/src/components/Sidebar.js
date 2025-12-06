import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Sidebar({ title, items }) {
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="sidebar-header">{title}</div>
      <ul className="sidebar-menu">
        {items.map((item, index) => (
          <li key={index}>
            <Link
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
