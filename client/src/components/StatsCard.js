import React from 'react';
import './StatsCard.css';

function StatsCard({ icon, label, value, trend }) {
  return (
    <div className="stats-card">
      <div className="card-top">
        <div className="card-icon">{icon}</div>
        <span className="trend-badge">
          {trend?.includes('+') ? '📈' : '📉'} {trend}
        </span>
      </div>
      <div className="card-content">
        <p className="card-label">{label}</p>
        <p className="card-value">{value}</p>
      </div>
      <div className="card-bar"></div>
    </div>
  );
}

export default StatsCard;
