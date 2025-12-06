import React from 'react';
import './ActivityChart.css';

function ActivityChart({ title }) {
  // Mock data for chart
  const data = [
    { day: 'Mon', value: 65 },
    { day: 'Tue', value: 78 },
    { day: 'Wed', value: 90 },
    { day: 'Thu', value: 81 },
    { day: 'Fri', value: 95 },
    { day: 'Sat', value: 72 },
    { day: 'Sun', value: 68 }
  ];

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="activity-chart">
      <div className="chart-header">
        <h3>{title}</h3>
        <span className="chart-period">This Week</span>
      </div>
      
      <div className="chart-container">
        <div className="chart-bars">
          {data.map((item, index) => (
            <div key={index} className="bar-wrapper">
              <div 
                className="bar"
                style={{ height: `${(item.value / maxValue) * 100}%` }}
              >
                <span className="bar-value">{item.value}</span>
              </div>
              <span className="bar-label">{item.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-footer">
        <div className="footer-stat">
          <span className="stat-label">Average</span>
          <span className="stat-value">79.9</span>
        </div>
        <div className="footer-stat">
          <span className="stat-label">Peak</span>
          <span className="stat-value">95</span>
        </div>
        <div className="footer-stat">
          <span className="stat-label">Total</span>
          <span className="stat-value">559</span>
        </div>
      </div>
    </div>
  );
}

export default ActivityChart;
