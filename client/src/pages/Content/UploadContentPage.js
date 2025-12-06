import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ContentSidebar from '../../components/ContentSidebar';
import AdminHeader from '../../components/AdminHeader';
import './UploadContentPage.css';

function UploadContentPage({ user }) {
  const [formData, setFormData] = useState({
    title: '',
    type: '',
    category: '',
    description: '',
    tags: '',
    dueDate: ''
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const contentTypes = [
    { value: 'text', label: '✍️ Text' },
    { value: 'image', label: '🖼️ Image (JPG, PNG)' },
    { value: 'document', label: '📄 Document (PDF, DOCX)' },
    { value: 'poster', label: '📰 Poster' },
    { value: 'banner', label: '🎨 Banner' },
    { value: 'blog', label: '📝 Blog Content' },
    { value: 'course', label: '🎓 Course Content' }
  ];

  const categories = [
    { value: 'course', label: 'Course Content' },
    { value: 'social', label: 'Social Content' },
    { value: 'blog', label: 'Blog' },
    { value: 'banner', label: 'Banner' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'other', label: 'Other' }
  ];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      
      // Create preview
      if (selectedFile.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setPreview(event.target.result);
        };
        reader.readAsDataURL(selectedFile);
      } else {
        setPreview(null);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setUploading(true);

    try {
      const uploadFormData = new FormData();
      uploadFormData.append('title', formData.title);
      uploadFormData.append('type', formData.type);
      uploadFormData.append('category', formData.category);
      uploadFormData.append('description', formData.description);
      uploadFormData.append('tags', formData.tags);
      uploadFormData.append('dueDate', formData.dueDate);
      if (file) {
        uploadFormData.append('file', file);
      }

      await axios.post('http://localhost:5001/api/content/upload', uploadFormData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      setSuccess('✅ Content uploaded successfully!');
      setFormData({
        title: '',
        type: '',
        category: '',
        description: '',
        tags: '',
        dueDate: ''
      });
      setFile(null);
      setPreview(null);

      setTimeout(() => navigate('/content/my-content'), 1500);
    } catch (error) {
      setError(error.response?.data?.error || 'Error uploading content');
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="content-layout">
      <ContentSidebar />
      <div className="content-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="content-area">
          <div className="page-header">
            <h1>📤 Upload Content</h1>
            <p>Add new content to your library</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <div className="upload-container">
            <form onSubmit={handleSubmit} className="upload-form">
              {/* Basic Info */}
              <div className="form-section">
                <h2>📋 Basic Information</h2>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Content Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter content title"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Content Type *</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      required
                    >
                      <option value="">Select type</option>
                      {contentTypes.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      required
                    >
                      <option value="">Select category</option>
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Due Date</label>
                    <input
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe your content..."
                    rows="4"
                  />
                </div>

                <div className="form-group">
                  <label>Tags / Keywords</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder="e.g., python, tutorial, beginner"
                  />
                </div>
              </div>

              {/* File Upload */}
              <div className="form-section">
                <h2>📁 Upload File</h2>
                
                <div className="file-upload-area">
                  <input
                    type="file"
                    id="file-input"
                    onChange={handleFileChange}
                    className="file-input"
                    accept=".jpg,.jpeg,.png,.pdf,.docx,.doc"
                  />
                  <label htmlFor="file-input" className="file-label">
                    <span className="upload-icon">📤</span>
                    <span className="upload-text">
                      {file ? file.name : 'Click to upload or drag and drop'}
                    </span>
                    <span className="upload-hint">
                      Supported: JPG, PNG, PDF, DOCX
                    </span>
                  </label>
                </div>

                {preview && (
                  <div className="preview-section">
                    <h3>Preview</h3>
                    <img src={preview} alt="Preview" className="preview-image" />
                  </div>
                )}
              </div>

              {/* Submit */}
              <div className="form-actions">
                <button type="submit" className="btn-primary" disabled={uploading}>
                  {uploading ? '⏳ Uploading...' : '📤 Upload Content'}
                </button>
                <button 
                  type="button" 
                  className="btn-secondary"
                  onClick={() => navigate('/content')}
                >
                  Cancel
                </button>
              </div>
            </form>

            {/* Info Box */}
            <div className="info-box">
              <h3>💡 Tips</h3>
              <ul>
                <li>Use clear, descriptive titles</li>
                <li>Add relevant tags for better organization</li>
                <li>Set due dates for important content</li>
                <li>Include detailed descriptions</li>
                <li>Supported formats: JPG, PNG, PDF, DOCX</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadContentPage;
