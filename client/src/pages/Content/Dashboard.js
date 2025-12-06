import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

function ContentDashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [content, setContent] = useState([]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', type: '', url: '', description: '' });
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, contentRes] = await Promise.all([
        axios.get('http://localhost:5001/api/content/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5001/api/content', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setStats(statsRes.data);
      setContent(contentRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/content/upload', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData({ title: '', type: '', url: '', description: '' });
      setShowUploadForm(false);
      fetchData();
    } catch (error) {
      console.error('Error uploading content:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { label: 'Dashboard', path: '/content' },
    { label: 'Upload Content', path: '/content/upload' },
    { label: 'My Content', path: '/content/my-content' }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar title="Content Team" items={menuItems} />
      <div className="main-layout">
        <Header title="Content Dashboard" user={user} onLogout={handleLogout} />
        <div className="content">
          {stats && (
            <div className="dashboard-grid">
              <div className="stat-card">
                <div className="stat-label">Uploads Today</div>
                <div className="stat-value">{stats.uploadsToday}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Pending Tasks</div>
                <div className="stat-value">{stats.pendingTasks}</div>
              </div>
            </div>
          )}

          <div className="card">
            <div className="card-title">
              Upload Content
              <button className="btn btn-primary" onClick={() => setShowUploadForm(!showUploadForm)}>
                + New Upload
              </button>
            </div>

            {showUploadForm && (
              <form onSubmit={handleUpload} className="upload-form">
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="text">Text</option>
                    <option value="image">Image</option>
                    <option value="pdf">PDF</option>
                    <option value="video">Video</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>URL</label>
                  <input
                    type="url"
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows="4"
                  />
                </div>
                <button type="submit" className="btn btn-primary">Upload</button>
              </form>
            )}
          </div>

          <div className="card">
            <div className="card-title">My Content</div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Type</th>
                    <th>Uploaded</th>
                  </tr>
                </thead>
                <tbody>
                  {content.map(item => (
                    <tr key={item.id}>
                      <td>{item.title}</td>
                      <td>{item.type}</td>
                      <td>{new Date(item.uploadedAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContentDashboard;
