import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ContentSidebar from '../../components/ContentSidebar';
import AdminHeader from '../../components/AdminHeader';
import './MyContentPage.css';

function MyContentPage({ user }) {
  const [content, setContent] = useState([]);
  const [filteredContent, setFilteredContent] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const contentTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'text', label: '✍️ Text' },
    { value: 'image', label: '🖼️ Image' },
    { value: 'document', label: '📄 Document' },
    { value: 'poster', label: '📰 Poster' },
    { value: 'banner', label: '🎨 Banner' }
  ];

  const statuses = [
    { value: 'all', label: 'All Status' },
    { value: 'draft', label: '📝 Draft' },
    { value: 'published', label: '✅ Published' }
  ];

  useEffect(() => {
    fetchContent();
  }, []);

  useEffect(() => {
    filterContent();
  }, [content, searchTerm, filterType, filterStatus]);

  const fetchContent = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/content', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContent(response.data);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterContent = () => {
    let filtered = content;

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(c => c.type === filterType);
    }

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(c => c.status === filterStatus);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.tags?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredContent(filtered);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this content?')) {
      try {
        await axios.delete(`http://localhost:5001/api/content/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchContent();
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
    return <div className="content-loading">Loading content...</div>;
  }

  return (
    <div className="content-layout">
      <ContentSidebar />
      <div className="content-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="content-area">
          <div className="page-header">
            <div>
              <h1>📁 My Content</h1>
              <p>Manage all your uploaded content</p>
            </div>
            <div className="header-stats">
              <span className="stat-badge">{content.length} Total</span>
              <span className="stat-badge">{filteredContent.length} Filtered</span>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="search-filter-section">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by title or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-group">
              <select 
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="filter-select"
              >
                {contentTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>

              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="filter-select"
              >
                {statuses.map(status => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Content Table */}
          <div className="content-card">
            <div className="table-wrapper">
              <table className="content-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Uploaded</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContent.length > 0 ? (
                    filteredContent.map(item => (
                      <tr key={item.id}>
                        <td>
                          <div className="content-title-cell">
                            <span className="type-icon">
                              {item.type === 'text' && '✍️'}
                              {item.type === 'image' && '🖼️'}
                              {item.type === 'document' && '📄'}
                              {item.type === 'poster' && '📰'}
                              {item.type === 'banner' && '🎨'}
                            </span>
                            <span>{item.title}</span>
                          </div>
                        </td>
                        <td>{item.type}</td>
                        <td>{item.category}</td>
                        <td>
                          <span className={`status-badge ${item.status?.toLowerCase()}`}>
                            {item.status === 'draft' && '📝 Draft'}
                            {item.status === 'published' && '✅ Published'}
                          </span>
                        </td>
                        <td>{new Date(item.uploadedAt).toLocaleDateString()}</td>
                        <td>
                          <button className="btn-icon" title="View">👁️</button>
                          <button className="btn-icon" title="Edit">✏️</button>
                          <button 
                            className="btn-icon delete"
                            onClick={() => handleDelete(item.id)}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="empty-state">
                        <p>No content found matching your criteria</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Stats Summary */}
          <div className="stats-summary">
            <div className="summary-item">
              <span className="summary-label">Total Content</span>
              <span className="summary-value">{content.length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Published</span>
              <span className="summary-value">{content.filter(c => c.status === 'published').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Drafts</span>
              <span className="summary-value">{content.filter(c => c.status === 'draft').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">This Month</span>
              <span className="summary-value">{content.filter(c => {
                const uploadDate = new Date(c.uploadedAt);
                const now = new Date();
                return uploadDate.getMonth() === now.getMonth() && uploadDate.getFullYear() === now.getFullYear();
              }).length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyContentPage;
