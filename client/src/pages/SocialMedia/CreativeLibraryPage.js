import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SocialMediaSidebar from '../../components/SocialMediaSidebar';
import AdminHeader from '../../components/AdminHeader';
import './CreativeLibraryPage.css';

function CreativeLibraryPage({ user }) {
  const [library, setLibrary] = useState([]);
  const [filteredLibrary, setFilteredLibrary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    fileType: 'all',
    platform: 'all',
    searchTerm: ''
  });

  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const fileTypes = [
    { label: 'All Files', value: 'all' },
    { label: 'Reels', value: 'reel' },
    { label: 'Posters', value: 'poster' },
    { label: 'Thumbnails', value: 'thumbnail' },
    { label: 'Graphics', value: 'graphic' },
    { label: 'Captions', value: 'caption' },
    { label: 'Hashtags', value: 'hashtag' }
  ];

  const platforms = ['All', 'Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'TikTok'];

  useEffect(() => {
    fetchLibrary();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [library, filters]);

  const fetchLibrary = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/social-media/library', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setLibrary(response.data || []);
    } catch (error) {
      console.error('Error fetching library:', error);
      setLibrary([]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = library;

    if (filters.fileType !== 'all') {
      filtered = filtered.filter(item => item.fileType === filters.fileType);
    }

    if (filters.platform !== 'all') {
      filtered = filtered.filter(item => 
        item.platforms && item.platforms.includes(filters.platform)
      );
    }

    if (filters.searchTerm) {
      filtered = filtered.filter(item =>
        item.name?.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        item.tags?.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    setFilteredLibrary(filtered);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getFileIcon = (fileType) => {
    const icons = {
      reel: '🎥',
      poster: '📸',
      thumbnail: '🖼️',
      graphic: '🎨',
      caption: '📝',
      hashtag: '#️⃣'
    };
    return icons[fileType] || '📁';
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  if (loading) {
    return <div className="social-media-loading">Loading library...</div>;
  }

  return (
    <div className="social-media-layout">
      <SocialMediaSidebar />
      <div className="social-media-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="social-media-area">
          <div className="library-container">
            <div className="library-header">
              <h1>📚 Creative Library</h1>
              <p>Repository of all your uploaded files and assets</p>
            </div>

            {/* Filters */}
            <div className="library-filters">
              <div className="filter-group">
                <label>File Type</label>
                <select name="fileType" value={filters.fileType} onChange={handleFilterChange}>
                  {fileTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Platform</label>
                <select name="platform" value={filters.platform} onChange={handleFilterChange}>
                  {platforms.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group search">
                <label>Search</label>
                <input
                  type="text"
                  name="searchTerm"
                  value={filters.searchTerm}
                  onChange={handleFilterChange}
                  placeholder="Search files..."
                />
              </div>
            </div>

            {/* Library Grid */}
            <div className="library-grid">
              {filteredLibrary.length > 0 ? (
                filteredLibrary.map((item, idx) => (
                  <div key={idx} className="library-card">
                    <div className="card-preview">
                      <span className="file-icon">{getFileIcon(item.fileType)}</span>
                    </div>
                    <div className="card-content">
                      <h3 className="file-name">{item.name}</h3>
                      <p className="file-type">{item.fileType}</p>
                      <p className="file-details">
                        {item.platforms?.join(', ') || 'N/A'} • {formatFileSize(item.fileSize || 0)}
                      </p>
                      <p className="upload-date">Uploaded: {item.uploadedOn || 'N/A'}</p>
                      {item.tags && (
                        <div className="file-tags">
                          {item.tags.split(',').slice(0, 2).map((tag, i) => (
                            <span key={i} className="tag">{tag.trim()}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="card-actions">
                      <button className="action-btn" title="Download">⬇️</button>
                      <button className="action-btn" title="Share">📤</button>
                      <button className="action-btn" title="Delete">🗑️</button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-files">
                  <p>📭 No files found</p>
                  <p className="subtitle">Try adjusting your filters</p>
                </div>
              )}
            </div>

            {/* Library Stats */}
            <div className="library-stats">
              <div className="stat-item">
                <span className="stat-icon">📁</span>
                <div className="stat-info">
                  <p className="stat-label">Total Files</p>
                  <p className="stat-value">{filteredLibrary.length}</p>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">💾</span>
                <div className="stat-info">
                  <p className="stat-label">Total Size</p>
                  <p className="stat-value">
                    {formatFileSize(filteredLibrary.reduce((sum, item) => sum + (item.fileSize || 0), 0))}
                  </p>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">🎬</span>
                <div className="stat-info">
                  <p className="stat-label">Reels</p>
                  <p className="stat-value">{filteredLibrary.filter(i => i.fileType === 'reel').length}</p>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">📸</span>
                <div className="stat-info">
                  <p className="stat-label">Posters</p>
                  <p className="stat-value">{filteredLibrary.filter(i => i.fileType === 'poster').length}</p>
                </div>
              </div>
            </div>

            {/* Hashtag Sets */}
            <div className="hashtag-section">
              <div className="section-header">
                <h2>#️⃣ Hashtag Sets</h2>
              </div>
              <div className="hashtag-grid">
                {[
                  { name: 'Education', tags: '#mentneo #education #learning #courses' },
                  { name: 'Promotion', tags: '#promo #offer #discount #limited' },
                  { name: 'Branding', tags: '#mentneo #brand #official #verified' },
                  { name: 'Engagement', tags: '#followus #likecomment #share #subscribe' }
                ].map((set, idx) => (
                  <div key={idx} className="hashtag-card">
                    <h4>{set.name}</h4>
                    <p>{set.tags}</p>
                    <button className="btn-copy">📋 Copy</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Caption Library */}
            <div className="caption-section">
              <div className="section-header">
                <h2>📝 Caption Library</h2>
              </div>
              <div className="caption-grid">
                {[
                  'Join us on this amazing learning journey! 🚀',
                  'Transform your skills with our expert-led courses 📚',
                  'Your success is our mission! 💪',
                  'Learn, grow, and achieve your dreams 🌟'
                ].map((caption, idx) => (
                  <div key={idx} className="caption-card">
                    <p>{caption}</p>
                    <button className="btn-copy">📋 Copy</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreativeLibraryPage;
