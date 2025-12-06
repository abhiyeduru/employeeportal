import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SocialMediaSidebar from '../../components/SocialMediaSidebar';
import AdminHeader from '../../components/AdminHeader';
import './NotificationsPage.css';

function NotificationsPage({ user }) {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'pending',
      title: 'Performance Update Pending',
      message: 'Please update performance metrics for yesterday\'s reels',
      time: '2 hours ago',
      icon: '⏰'
    },
    {
      id: 2,
      type: 'request',
      title: 'New Content Request',
      message: 'Admin requested 3 promotional reels for the summer campaign',
      time: '4 hours ago',
      icon: '📢'
    },
    {
      id: 3,
      type: 'feedback',
      title: 'Admin Feedback',
      message: 'Great engagement on the latest Instagram reel! Keep it up.',
      time: '1 day ago',
      icon: '💬'
    },
    {
      id: 4,
      type: 'task',
      title: 'Weekly Tasks',
      message: 'Your weekly social media tasks are ready for review',
      time: '2 days ago',
      icon: '📋'
    },
    {
      id: 5,
      type: 'trending',
      title: 'Trending Sound Ideas',
      message: 'New trending sounds available for your reels this week',
      time: '3 days ago',
      icon: '🎵'
    }
  ]);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications([]);
  };

  const getNotificationColor = (type) => {
    const colors = {
      pending: '#fef3c7',
      request: '#dbeafe',
      feedback: '#dcfce7',
      task: '#e9d5ff',
      trending: '#fce7f3'
    };
    return colors[type] || '#f1f5f9';
  };

  return (
    <div className="social-media-layout">
      <SocialMediaSidebar />
      <div className="social-media-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="social-media-area">
          <div className="notifications-container">
            <div className="notifications-header">
              <h1>🔔 Notifications</h1>
              <p>Stay updated with important alerts and messages</p>
            </div>

            {/* Notification Controls */}
            <div className="notification-controls">
              <div className="control-info">
                <span className="badge">{notifications.length}</span>
                <span className="info-text">New notifications</span>
              </div>
              {notifications.length > 0 && (
                <button className="btn-mark-all" onClick={handleMarkAllAsRead}>
                  Mark all as read
                </button>
              )}
            </div>

            {/* Notifications List */}
            <div className="notifications-list">
              {notifications.length > 0 ? (
                notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className="notification-item"
                    style={{ backgroundColor: getNotificationColor(notification.type) }}
                  >
                    <div className="notification-icon">
                      {notification.icon}
                    </div>
                    <div className="notification-content">
                      <h3 className="notification-title">{notification.title}</h3>
                      <p className="notification-message">{notification.message}</p>
                      <p className="notification-time">{notification.time}</p>
                    </div>
                    <button 
                      className="btn-close"
                      onClick={() => handleMarkAsRead(notification.id)}
                      title="Dismiss"
                    >
                      ✕
                    </button>
                  </div>
                ))
              ) : (
                <div className="no-notifications">
                  <span className="empty-icon">📭</span>
                  <p>All caught up!</p>
                  <p className="subtitle">You have no new notifications</p>
                </div>
              )}
            </div>

            {/* Notification Preferences */}
            <div className="preferences-card">
              <div className="card-header">
                <h2>⚙️ Notification Preferences</h2>
              </div>
              <div className="preferences-grid">
                <div className="preference-item">
                  <div className="preference-info">
                    <p className="preference-label">Performance Updates</p>
                    <p className="preference-desc">Get notified about pending performance updates</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                <div className="preference-item">
                  <div className="preference-info">
                    <p className="preference-label">Content Requests</p>
                    <p className="preference-desc">Receive new content requests from admin</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                <div className="preference-item">
                  <div className="preference-info">
                    <p className="preference-label">Admin Feedback</p>
                    <p className="preference-desc">Get notified of admin feedback and comments</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                <div className="preference-item">
                  <div className="preference-info">
                    <p className="preference-label">Weekly Tasks</p>
                    <p className="preference-desc">Receive weekly task summaries</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                <div className="preference-item">
                  <div className="preference-info">
                    <p className="preference-label">Trending Sounds</p>
                    <p className="preference-desc">Get notified about trending sounds and ideas</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                <div className="preference-item">
                  <div className="preference-info">
                    <p className="preference-label">Email Notifications</p>
                    <p className="preference-desc">Receive notifications via email</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotificationsPage;
