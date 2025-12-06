import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SocialMediaSidebar from '../../components/SocialMediaSidebar';
import AdminHeader from '../../components/AdminHeader';
import './UploadReelPage.css';

function UploadReelPage({ user }) {
  const [formData, setFormData] = useState({
    title: '',
    reel: null,
    platforms: [],
    caption: '',
    hashtags: '',
    category: 'Promo',
    thumbnail: null,
    dateOfPosting: new Date().toISOString().split('T')[0],
    likes: 0,
    comments: 0,
    shares: 0,
    reach: 0,
    saves: 0
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const platforms = ['Instagram', 'YouTube Shorts', 'Facebook Reels', 'LinkedIn', 'TikTok'];
  const categories = ['Promo', 'Course', 'Branding', 'Event', 'Announcement'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files[0]) {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
    }
  };

  const handlePlatformToggle = (platform) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.reel || formData.platforms.length === 0) {
      setMessage('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('reel', formData.reel);
      data.append('platforms', JSON.stringify(formData.platforms));
      data.append('caption', formData.caption);
      data.append('hashtags', formData.hashtags);
      data.append('category', formData.category);
      if (formData.thumbnail) data.append('thumbnail', formData.thumbnail);
      data.append('dateOfPosting', formData.dateOfPosting);
      data.append('likes', formData.likes);
      data.append('comments', formData.comments);
      data.append('shares', formData.shares);
      data.append('reach', formData.reach);
      data.append('saves', formData.saves);

      await axios.post('http://localhost:5001/api/social-media/upload-reel', data, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      setMessage('Reel uploaded successfully!');
      setTimeout(() => navigate('/social-media/content'), 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error uploading reel');
    } finally {
      setLoading(false);
    }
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
          <div className="upload-container">
            <div className="upload-header">
              <h1>🎥 Upload Reel</h1>
              <p>Share your video content across multiple platforms</p>
            </div>

            {message && (
              <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="upload-form">
              {/* Title */}
              <div className="form-group">
                <label>Reel Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter reel title"
                  required
                />
              </div>

              {/* Reel Upload */}
              <div className="form-group">
                <label>Upload Reel (MP4 / MOV) *</label>
                <div className="file-input-wrapper">
                  <input
                    type="file"
                    name="reel"
                    onChange={handleFileChange}
                    accept="video/mp4,video/quicktime"
                    required
                  />
                  <div className="file-input-label">
                    <span className="file-icon">📹</span>
                    <span>{formData.reel ? formData.reel.name : 'Click to upload or drag and drop'}</span>
                  </div>
                </div>
              </div>

              {/* Platforms */}
              <div className="form-group">
                <label>Choose Platforms *</label>
                <div className="platforms-grid">
                  {platforms.map(platform => (
                    <label key={platform} className="platform-checkbox">
                      <input
                        type="checkbox"
                        checked={formData.platforms.includes(platform)}
                        onChange={() => handlePlatformToggle(platform)}
                      />
                      <span>{platform}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Caption */}
              <div className="form-group">
                <label>Caption</label>
                <textarea
                  name="caption"
                  value={formData.caption}
                  onChange={handleInputChange}
                  placeholder="Write your caption here..."
                  rows="4"
                />
              </div>

              {/* Hashtags */}
              <div className="form-group">
                <label>Hashtags</label>
                <input
                  type="text"
                  name="hashtags"
                  value={formData.hashtags}
                  onChange={handleInputChange}
                  placeholder="#mentneo #education #learning"
                />
              </div>

              {/* Category */}
              <div className="form-group">
                <label>Category</label>
                <select name="category" value={formData.category} onChange={handleInputChange}>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Thumbnail */}
              <div className="form-group">
                <label>Upload Thumbnail (Optional)</label>
                <div className="file-input-wrapper">
                  <input
                    type="file"
                    name="thumbnail"
                    onChange={handleFileChange}
                    accept="image/*"
                  />
                  <div className="file-input-label">
                    <span className="file-icon">🖼️</span>
                    <span>{formData.thumbnail ? formData.thumbnail.name : 'Click to upload thumbnail'}</span>
                  </div>
                </div>
              </div>

              {/* Date of Posting */}
              <div className="form-group">
                <label>Date of Posting</label>
                <input
                  type="date"
                  name="dateOfPosting"
                  value={formData.dateOfPosting}
                  onChange={handleInputChange}
                />
              </div>

              {/* Performance Section */}
              <div className="performance-section">
                <h3>📊 Performance Metrics (Optional)</h3>
                <div className="metrics-grid">
                  <div className="form-group">
                    <label>Likes</label>
                    <input
                      type="number"
                      name="likes"
                      value={formData.likes}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>
                  <div className="form-group">
                    <label>Comments</label>
                    <input
                      type="number"
                      name="comments"
                      value={formData.comments}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>
                  <div className="form-group">
                    <label>Shares</label>
                    <input
                      type="number"
                      name="shares"
                      value={formData.shares}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>
                  <div className="form-group">
                    <label>Reach</label>
                    <input
                      type="number"
                      name="reach"
                      value={formData.reach}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>
                  <div className="form-group">
                    <label>Saves</label>
                    <input
                      type="number"
                      name="saves"
                      value={formData.saves}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="form-actions">
                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading ? 'Uploading...' : '🚀 Upload Reel'}
                </button>
                <button type="button" className="btn-cancel" onClick={() => navigate('/social-media')}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadReelPage;
