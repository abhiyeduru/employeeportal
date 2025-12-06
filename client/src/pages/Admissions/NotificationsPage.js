import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './NotificationsPage.css';

function NotificationsPage({ user }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admissions/notifications', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const notifs = Array.isArray(res.data) ? res.data : [];
      setNotifications(notifs);
      setUnreadCount(notifs.filter(n => !n.read).length);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      setError('Failed to load notifications');
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admissions/notifications/${id}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchNotifications();
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const handleClearAll = async () => {
    if (window.confirm('Clear all notifications?')) {
      try {
        await axios.delete('http://localhost:5000/api/admissions/notifications', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setNotifications([]);
        setUnreadCount(0);
      } catch (error) {
        console.error('Error clearing notifications:', error);
      }
    }
  };

  const getNotificationIcon = (type) => {
    const icons = {
      NEW_LEADS: '🎯',
      FOLLOWUP_REMINDER: '⏰',
      PAYMENT_ALERT: '💳',
      ADMIN_MESSAGE: '📢',
      TASK: '✅',
      REMINDER: '🔔',
      ALERT: '⚠️'
    };
    return icons[type] || '📬';
  };

  const getNotificationColor = (type) => {
    const colors = {
      NEW_LEADS: '#0066cc',
      FOLLOWUP_REMINDER: '#ffa500',
      PAYMENT_ALERT: '#00cc00',
      ADMIN_MESSAGE: '#ff6600',
      TASK: '#0066cc',
      REMINDER: '#ffa500',
      ALERT: '#cc0000'
    };
    return colors[type] || '#666';
  };

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h1>🔔 Notifications</h1>
        <div className="header-actions">
          <span className="unread-badge">{unreadCount} Unread</span>
          {notifications.length > 0 && (
            <button className="btn btn-secondary" onClick={handleClearAll}>
              Clear All
            </button>
          )}
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="notifications-list">
        {notifications.length > 0 ? (
          notifications.map((notif, idx) => (
            <div
              key={idx}
              className={`notification-item ${notif.read ? 'read' : 'unread'}`}
              style={{ borderLeftColor: getNotificationColor(notif.type) }}
            >
              <div className="notif-icon">{getNotificationIcon(notif.type)}</div>
              <div className="notif-content">
                <div className="notif-title">{notif.title}</div>
                <div className="notif-message">{notif.message}</div>
                <div className="notif-time">
                  {new Date(notif.createdAt).toLocaleString()}
                </div>
              </div>
              <div className="notif-actions">
                {!notif.read && (
                  <button
                    className="btn-icon"
                    onClick={() => handleMarkAsRead(notif.id)}
                    title="Mark as read"
                  >
                    ✓
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>No notifications</p>
            <p className="empty-hint">You're all caught up!</p>
          </div>
        )}
      </div>

      {/* Notification Types Info */}
      <div className="notification-types">
        <h3>Notification Types</h3>
        <div className="types-grid">
          <div className="type-card">
            <div className="type-icon">🎯</div>
            <div className="type-name">New Leads</div>
            <p>When admin assigns new leads to you</p>
          </div>
          <div className="type-card">
            <div className="type-icon">⏰</div>
            <div className="type-name">Follow-up Reminders</div>
            <p>Reminders for scheduled follow-ups</p>
          </div>
          <div className="type-card">
            <div className="type-icon">💳</div>
            <div className="type-name">Payment Alerts</div>
            <p>When payments are added or verified</p>
          </div>
          <div className="type-card">
            <div className="type-icon">📢</div>
            <div className="type-name">Admin Messages</div>
            <p>Important messages from admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotificationsPage;
