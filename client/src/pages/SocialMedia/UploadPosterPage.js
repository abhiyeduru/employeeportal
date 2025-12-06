import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SocialMediaSidebar from '../../components/SocialMediaSidebar';
import AdminHeader from '../../components/AdminHeader';
import './UploadPosterPage.css';

function UploadPosterPage({ user }) {
  const [formData, setFormData] = useState({
    title: '',
    poster: null,
    platforms: [],
    caption: '',
    tags: '',
    campaignName: '',
    dateOfPosting: new Date().toISOString().split('T')[0]
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const platforms = ['Instagram', 'Facebook', 'LinkedIn', 'Students Group', 'WhatsApp Promotions'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const { files } = e.target;
    if (files[0]) {
      setFormData(prev => ({
        ...prev,
        poster: files[0]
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
    
    if (!formData.title || !formData.poster || formData.platforms.length === 0) {
      setMessage('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('poster', formData.poster);
      data.append('platforms', JSON.stringify(formData.platforms));
      data.append('caption', formData.caption);
      data.append('tags', formData.tags);
      data.append('campaignName', formData.campaignName);
      data.append('dateOfPosting', formData.dateOfPosting);

      await axios.post('http://localhost:5001/api/social-media/upload-poster', data, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      setMessage('Poster uploaded successfully!');
      setTimeout(() => navigate('/social-media/content'), 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error uploading poster');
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
              <h1>📸 Upload Poster</h1>
              <p>Share promotional graphics and banners across platforms</p>
            </div>

            {message && (
              <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="upload-form">
              {/* Title */}
              <div className="form-group">
                <label>Poster Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter poster title"
                  required
                />
              </div>

              {/* Poster Upload */}
              <div className="form-group">
                <label>Upload Poster (PNG/JPG/PDF) *</label>
                <div className="file-input-wrapper">
                  <input
                    type="file"
                    name="poster"
                    onChange={handleFileChange}
                    accept="image/png,image/jpeg,application/pdf"
                    required
                  />
                  <div className="file-input-label">
                    <span className="file-icon">🖼️</span>
                    <span>{formData.poster ? formData.poster.name : 'Click to upload or drag and drop'}</span>
                  </div>
                </div>
              </div>

              {/* Platforms */}
              <div className="form-group">
                <label>Platforms *</label>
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

              {/* Tags */}
              <div className="form-group">
                <label>Tags</label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleInputChange}
                  placeholder="education, mentneo, learning"
                />
              </div>

              {/* Campaign Name */}
              <div className="form-group">
                <label>Campaign Name</label>
                <input
                  type="text"
                  name="campaignName"
                  value={formData.campaignName}
                  onChange={handleInputChange}
                  placeholder="e.g., Summer Campaign 2024"
                />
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

              {/* Submit Button */}
              <div className="form-actions">
                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading ? 'Uploading...' : '🚀 Upload Poster'}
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

export default UploadPosterPage;
