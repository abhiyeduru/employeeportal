import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SocialMediaSidebar from '../../components/SocialMediaSidebar';
import AdminHeader from '../../components/AdminHeader';
import './SettingsPage.css';

function SettingsPage({ user }) {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    onlineStatus: 'active'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setMessage('Profile updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage('Passwords do not match!');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setMessage('Password must be at least 6 characters!');
      return;
    }

    setMessage('Password changed successfully!');
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setTimeout(() => setMessage(''), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="social-media-layout">
      <SocialMediaSidebar />
      <div className="social-media-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="social-media-area">
          <div className="settings-container">
            <div className="settings-header">
              <h1>⚙️ Settings</h1>
              <p>Manage your profile and account preferences</p>
            </div>

            {message && (
              <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}

            <div className="settings-grid">
              {/* Profile Settings */}
              <div className="settings-card">
                <div className="card-header">
                  <h2>👤 Profile Information</h2>
                </div>

                <form onSubmit={handleProfileUpdate} className="settings-form">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="form-group">
                    <label>Online Status</label>
                    <select name="onlineStatus" value={formData.onlineStatus} onChange={handleInputChange}>
                      <option value="active">🟢 Active</option>
                      <option value="away">🟡 Away</option>
                      <option value="offline">⚫ Offline</option>
                    </select>
                  </div>

                  <button type="submit" className="btn-save">💾 Save Changes</button>
                </form>
              </div>

              {/* Password Settings */}
              <div className="settings-card">
                <div className="card-header">
                  <h2>🔐 Change Password</h2>
                </div>

                <form onSubmit={handlePasswordUpdate} className="settings-form">
                  <div className="form-group">
                    <label>Current Password</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter current password"
                    />
                  </div>

                  <div className="form-group">
                    <label>New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter new password"
                    />
                  </div>

                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Confirm new password"
                    />
                  </div>

                  <button type="submit" className="btn-save">🔄 Update Password</button>
                </form>
              </div>

              {/* Account Settings */}
              <div className="settings-card">
                <div className="card-header">
                  <h2>🛡️ Account Settings</h2>
                </div>

                <div className="settings-list">
                  <div className="settings-item">
                    <div className="item-info">
                      <p className="item-label">Two-Factor Authentication</p>
                      <p className="item-desc">Add an extra layer of security to your account</p>
                    </div>
                    <label className="toggle">
                      <input type="checkbox" />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="settings-item">
                    <div className="item-info">
                      <p className="item-label">Email Notifications</p>
                      <p className="item-desc">Receive email updates about your account</p>
                    </div>
                    <label className="toggle">
                      <input type="checkbox" defaultChecked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="settings-item">
                    <div className="item-info">
                      <p className="item-label">Activity Alerts</p>
                      <p className="item-desc">Get notified of unusual account activity</p>
                    </div>
                    <label className="toggle">
                      <input type="checkbox" defaultChecked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="settings-item">
                    <div className="item-info">
                      <p className="item-label">Data Privacy</p>
                      <p className="item-desc">Control how your data is used</p>
                    </div>
                    <button className="btn-link">Manage →</button>
                  </div>
                </div>
              </div>

              {/* Preferences */}
              <div className="settings-card">
                <div className="card-header">
                  <h2>🎨 Preferences</h2>
                </div>

                <div className="settings-list">
                  <div className="settings-item">
                    <div className="item-info">
                      <p className="item-label">Theme</p>
                      <p className="item-desc">Choose your preferred theme</p>
                    </div>
                    <select className="preference-select">
                      <option>Light</option>
                      <option>Dark</option>
                      <option>Auto</option>
                    </select>
                  </div>

                  <div className="settings-item">
                    <div className="item-info">
                      <p className="item-label">Language</p>
                      <p className="item-desc">Select your preferred language</p>
                    </div>
                    <select className="preference-select">
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Spanish</option>
                    </select>
                  </div>

                  <div className="settings-item">
                    <div className="item-info">
                      <p className="item-label">Time Zone</p>
                      <p className="item-desc">Set your time zone</p>
                    </div>
                    <select className="preference-select">
                      <option>IST (UTC+5:30)</option>
                      <option>UTC</option>
                      <option>EST (UTC-5)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="settings-card danger">
                <div className="card-header">
                  <h2>⚠️ Danger Zone</h2>
                </div>

                <div className="danger-actions">
                  <div className="danger-item">
                    <div className="item-info">
                      <p className="item-label">Logout All Devices</p>
                      <p className="item-desc">Sign out from all active sessions</p>
                    </div>
                    <button className="btn-danger">Logout All</button>
                  </div>

                  <div className="danger-item">
                    <div className="item-info">
                      <p className="item-label">Delete Account</p>
                      <p className="item-desc">Permanently delete your account and data</p>
                    </div>
                    <button className="btn-danger-delete">Delete Account</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Account Info */}
            <div className="account-info">
              <div className="info-card">
                <h3>📋 Account Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Role:</span>
                    <span className="info-value">Social Media Manager</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Member Since:</span>
                    <span className="info-value">January 2024</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Last Login:</span>
                    <span className="info-value">Today at 10:30 AM</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Account Status:</span>
                    <span className="info-value">✅ Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
