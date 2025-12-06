import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SocialMediaSidebar from '../../components/SocialMediaSidebar';
import AdminHeader from '../../components/AdminHeader';
import './AllUploadsPage.css';

function AllUploadsPage({ user }) {
  const [content, setContent] = useState([]);
  const [filteredContent, setFilteredContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: 'all',
    platform: 'all',
    category: 'all',
    searchTerm: ''
  });

  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchContent();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [content, filters]);

  const fetchContent = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/social-media/content', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setContent(response.data || []);
    } catch (error) {
      console.error('Error fetching content:', error);
      setContent([]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = content;

    if (filters.type !== 'all') {
      filtered = filtered.filter(item => item.type === filters.type);
    }

    if (filters.platform !== 'all') {
      filtered = filtered.filter(item => 
        item.platforms && item.platforms.includes(filters.platform)
      );
    }

    if (filters.category !== 'all') {
      filtered = filtered.filter(item => item.category === filters.category);
    }

    if (filters.searchTerm) {
      filtered = filtered.filter(item =>
        item.title?.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        item.hashtags?.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        item.tags?.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    setFilteredContent(filtered);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this content?')) {
      try {
        await axios.delete(`http://localhost:5001/api/social-media/content/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setContent(content.filter(item => item.id !== id));
      } catch (error) {
        console.error('Error deleting content:', error);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div className="social-media-loading">Loading content...</div>;
  }

  return (
    <div className="social-media-layout">
      <SocialMediaSidebar />
      <div className="social-media-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="social-media-area">
          <div className="uploads-container">
            <div className="uploads-header">
              <h1>📁 All Uploads</h1>
              <p>Manage all your reels and posters</p>
            </div>

            {/* Filters */}
            <div className="filters-section">
              <div className="filter-group">
                <label>Type</label>
                <select name="type" value={filters.type} onChange={handleFilterChange}>
                  <option value="all">All Types</option>
                  <option value="reel">Reels</option>
                  <option value="poster">Posters</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Platform</label>
                <select name="platform" value={filters.platform} onChange={handleFilterChange}>
                  <option value="all">All Platforms</option>
                  <option value="Instagram">Instagram</option>
                  <option value="YouTube Shorts">YouTube Shorts</option>
                  <option value="Facebook Reels">Facebook Reels</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="TikTok">TikTok</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Category</label>
                <select name="category" value={filters.category} onChange={handleFilterChange}>
                  <option value="all">All Categories</option>
                  <option value="Promo">Promo</option>
                  <option value="Course">Course</option>
                  <option value="Branding">Branding</option>
                  <option value="Event">Event</option>
                  <option value="Announcement">Announcement</option>
                </select>
              </div>

              <div className="filter-group search">
                <label>Search</label>
                <input
                  type="text"
                  name="searchTerm"
                  value={filters.searchTerm}
                  onChange={handleFilterChange}
                  placeholder="Search by title, tags, or hashtags..."
                />
              </div>
            </div>

            {/* Content Table */}
            <div className="content-table-wrapper">
              {filteredContent.length > 0 ? (
                <table className="content-table">
                  <thead>
                    <tr>
                      <th>Preview</th>
                      <th>Title</th>
                      <th>Type</th>
                      <th>Platforms</th>
                      <th>Date</th>
                      <th>Engagement</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredContent.map((item, idx) => (
                      <tr key={idx}>
                        <td>
                          <div className="preview-cell">
                            {item.type === 'reel' ? '🎥' : '📸'}
                          </div>
                        </td>
                        <td>
                          <div className="title-cell">
                            <p className="title">{item.title}</p>
                            <p className="subtitle">{item.category}</p>
                          </div>
                        </td>
                        <td>
                          <span className={`type-badge ${item.type}`}>
                            {item.type === 'reel' ? 'Reel' : 'Poster'}
                          </span>
                        </td>
                        <td>
                          <div className="platforms-cell">
                            {item.platforms?.slice(0, 2).map((p, i) => (
                              <span key={i} className="platform-tag">{p}</span>
                            ))}
                            {item.platforms?.length > 2 && (
                              <span className="platform-tag">+{item.platforms.length - 2}</span>
                            )}
                          </div>
                        </td>
                        <td>{item.date || 'Today'}</td>
                        <td>
                          <div className="engagement-cell">
                            <span>❤️ {item.likes || 0}</span>
                            <span>💬 {item.comments || 0}</span>
                          </div>
                        </td>
                        <td>
                          <div className="actions-cell">
                            <button className="action-btn view" title="View">👁️</button>
                            <button className="action-btn edit" title="Edit">✏️</button>
                            <button 
                              className="action-btn delete" 
                              title="Delete"
                              onClick={() => handleDelete(item.id)}
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="no-content">
                  <p>📭 No content found</p>
                  <p className="subtitle">Try adjusting your filters or upload new content</p>
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="summary-section">
              <div className="summary-stat">
                <span className="stat-label">Total Content</span>
                <span className="stat-value">{filteredContent.length}</span>
              </div>
              <div className="summary-stat">
                <span className="stat-label">Total Engagement</span>
                <span className="stat-value">
                  {filteredContent.reduce((sum, item) => sum + (item.likes || 0), 0)}
                </span>
              </div>
              <div className="summary-stat">
                <span className="stat-label">Avg Engagement</span>
                <span className="stat-value">
                  {filteredContent.length > 0 
                    ? Math.round(filteredContent.reduce((sum, item) => sum + (item.likes || 0), 0) / filteredContent.length)
                    : 0
                  }
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AllUploadsPage;
