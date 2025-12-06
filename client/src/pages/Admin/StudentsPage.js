import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './StudentsPage.css';

function StudentsPage({ user }) {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState({ 
    name: '', email: '', phone: '', course: '', leadSource: '', status: 'interested', notes: '' 
  });
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [students, searchTerm, filterStatus]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/students', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudents(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error fetching students:', error);
      setStudents([]);
    }
  };

  const filterStudents = () => {
    let filtered = students;

    if (searchTerm) {
      filtered = filtered.filter(s =>
        s.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.phone?.includes(searchTerm)
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(s => s.status === filterStatus);
    }

    setFilteredStudents(filtered);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/students', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Student added successfully');
      setFormData({ name: '', email: '', phone: '', course: '', leadSource: '', status: 'interested', notes: '' });
      setShowForm(false);
      fetchStudents();
    } catch (error) {
      setError('Error adding student');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this student?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/students/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSuccess('Student deleted');
        fetchStudents();
      } catch (error) {
        setError('Error deleting student');
      }
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError('');
    setSuccess('');

    const formDataUpload = new FormData();
    formDataUpload.append('file', file);

    try {
      const res = await axios.post('http://localhost:5000/api/admin/students/upload', formDataUpload, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setSuccess(`${res.data.imported} students imported successfully`);
      setShowUpload(false);
      setTimeout(() => fetchStudents(), 500);
    } catch (error) {
      console.error('Upload error:', error);
      setError(error.response?.data?.error || 'Error uploading file');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      interested: '#0066cc',
      'not-interested': '#cc0000',
      'follow-up': '#ffa500',
      'payment-pending': '#ff6600',
      'payment-completed': '#00cc00'
    };
    return colors[status] || '#999';
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>👨‍🎓 Students Management</h1>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Cancel' : '+ Add Student'}
          </button>
          <button className="btn btn-secondary" onClick={() => setShowUpload(!showUpload)}>
            📤 Upload Sheet
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="form-card">
          <div className="form-group">
            <label>Name *</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Course</label>
            <input type="text" value={formData.course} onChange={(e) => setFormData({ ...formData, course: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Lead Source</label>
            <select value={formData.leadSource} onChange={(e) => setFormData({ ...formData, leadSource: e.target.value })}>
              <option value="">Select</option>
              <option value="website">Website</option>
              <option value="referral">Referral</option>
              <option value="social">Social Media</option>
              <option value="ads">Ads</option>
            </select>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
              <option value="interested">Interested</option>
              <option value="not-interested">Not Interested</option>
              <option value="follow-up">Follow-Up</option>
              <option value="payment-pending">Payment Pending</option>
              <option value="payment-completed">Payment Completed</option>
            </select>
          </div>
          <div className="form-group full-width">
            <label>Notes</label>
            <textarea value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} rows="3" />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Add Student</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      {showUpload && (
        <div className="upload-card">
          <h3>📤 Upload Student Data</h3>
          <p>Upload Google Sheet (.xlsx / .csv)</p>
          <input type="file" accept=".xlsx,.csv" onChange={handleFileUpload} />
          <button className="btn btn-secondary" onClick={() => setShowUpload(false)}>Cancel</button>
        </div>
      )}

      <div className="filters-section">
        <input 
          type="text" 
          placeholder="Search by name, email, or phone..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="filter-select">
          <option value="all">All Status</option>
          <option value="interested">Interested</option>
          <option value="not-interested">Not Interested</option>
          <option value="follow-up">Follow-Up</option>
          <option value="payment-pending">Payment Pending</option>
          <option value="payment-completed">Payment Completed</option>
        </select>
      </div>

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Course</th>
                <th>Status</th>
                <th>Lead Source</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map(student => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.phone || '-'}</td>
                    <td>{student.course || '-'}</td>
                    <td><span className="status-badge" style={{ backgroundColor: getStatusColor(student.status) }}>{student.status}</span></td>
                    <td>{student.leadSource || '-'}</td>
                    <td>
                      <button className="btn-icon" title="View">👁️</button>
                      <button className="btn-icon" title="Edit">✏️</button>
                      <button className="btn-icon btn-danger" onClick={() => handleDelete(student.id)} title="Delete">🗑️</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>No students found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StudentsPage;
