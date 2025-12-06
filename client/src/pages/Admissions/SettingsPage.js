import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './SettingsPage.css';

function SettingsPage({ user }) {
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [availability, setAvailability] = useState('online');
  const [profilePicture, setProfilePicture] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await axios.put(
        'http://localhost:5000/api/admissions/profile',
        { name, phone, email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess('Profile updated successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Error updating profile');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      await axios.post(
        'http://localhost:5000/api/admissions/change-password',
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Error changing password');
    }
  };

  const handleUpdateAvailability = async (status) => {
    try {
      await axios.put(
        'http://localhost:5000/api/admissions/availability',
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAvailability(status);
      setSuccess(`Status updated to ${status}`);
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Error updating status');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleProfilePictureChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('profilePicture', file);

    try {
      await axios.post(
        'http://localhost:5000/api/admissions/profile-picture',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );
      setSuccess('Profile picture updated');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Error uploading profile picture');
    }
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>⚙️ Settings</h1>
        <p>Manage your profile and preferences</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="settings-layout">
        {/* Profile Section */}
        <div className="settings-card">
          <h2>👤 Profile Information</h2>
          <form onSubmit={handleUpdateProfile} className="settings-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
              />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your phone number"
              />
            </div>

            <button type="submit" className="btn btn-primary">💾 Save Changes</button>
          </form>
        </div>

        {/* Availability Section */}
        <div className="settings-card">
          <h2>🟢 Availability Status</h2>
          <div className="availability-section">
            <p>Current Status: <strong>{availability.toUpperCase()}</strong></p>
            <div className="availability-buttons">
              <button
                className={`status-btn ${availability === 'online' ? 'active' : ''}`}
                onClick={() => handleUpdateAvailability('online')}
              >
                🟢 Online
              </button>
              <button
                className={`status-btn ${availability === 'busy' ? 'active' : ''}`}
                onClick={() => handleUpdateAvailability('busy')}
              >
                🟡 Busy
              </button>
              <button
                className={`status-btn ${availability === 'offline' ? 'active' : ''}`}
                onClick={() => handleUpdateAvailability('offline')}
              >
                🔴 Offline
              </button>
            </div>
          </div>
        </div>

        {/* Profile Picture Section */}
        <div className="settings-card">
          <h2>📸 Profile Picture</h2>
          <div className="profile-picture-section">
            <div className="picture-preview">
              <div className="placeholder">📷</div>
            </div>
            <div className="picture-upload">
              <label htmlFor="profilePicture" className="upload-label">
                Choose Image
              </label>
              <input
                id="profilePicture"
                type="file"
                accept="image/*"
                onChange={handleProfilePictureChange}
                style={{ display: 'none' }}
              />
              <p className="upload-hint">JPG, PNG (Max 5MB)</p>
            </div>
          </div>
        </div>

        {/* Password Section */}
        <div className="settings-card">
          <h2>🔐 Change Password</h2>
          <form onSubmit={handleChangePassword} className="settings-form">
            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                required
              />
            </div>

            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                required
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">🔒 Change Password</button>
          </form>
        </div>

        {/* Logout Section */}
        <div className="settings-card logout-card">
          <h2>🚪 Session</h2>
          <p>Logged in as: <strong>{user?.email}</strong></p>
          <button onClick={handleLogout} className="btn btn-danger">
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
