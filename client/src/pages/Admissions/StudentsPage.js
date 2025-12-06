import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AdmissionsSidebar from '../../components/AdmissionsSidebar';
import AdminHeader from '../../components/AdminHeader';
import './StudentsPage.css';

function StudentsPage({ user }) {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const statuses = [
    { value: 'all', label: 'All Students' },
    { value: 'interested', label: '😊 Interested' },
    { value: 'not-interested', label: '❌ Not Interested' },
    { value: 'follow-up', label: '⏰ Follow-up' },
    { value: 'not-answered', label: '❓ Not Answered' },
    { value: 'payment-pending', label: '💰 Payment Pending' },
    { value: 'payment-completed', label: '✅ Payment Completed' }
  ];

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [students, searchTerm, filterStatus]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/admissions/students', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterStudents = () => {
    let filtered = students;

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(s => s.status?.toLowerCase() === filterStatus);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(s =>
        s.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.phone?.includes(searchTerm) ||
        s.course?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredStudents(filtered);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleStudentClick = (studentId) => {
    navigate(`/admissions/student/${studentId}`);
  };

  if (loading) {
    return <div className="admissions-loading">Loading students...</div>;
  }

  return (
    <div className="admissions-layout">
      <AdmissionsSidebar />
      <div className="admissions-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="admissions-content">
          <div className="page-header">
            <div>
              <h1>👥 Students Database</h1>
              <p>Manage and track all student leads</p>
            </div>
            <div className="header-stats">
              <span className="stat-badge">{students.length} Total</span>
              <span className="stat-badge">{filteredStudents.length} Filtered</span>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="search-filter-section">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by name, phone, or course..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-group">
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

          {/* Students Table */}
          <div className="admissions-card">
            <div className="table-wrapper">
              <table className="students-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Course</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Last Updated</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map(student => (
                      <tr key={student.id} onClick={() => handleStudentClick(student.id)}>
                        <td>
                          <div className="student-name-cell">
                            <div className="avatar">{student.name?.charAt(0)}</div>
                            <span>{student.name}</span>
                          </div>
                        </td>
                        <td>{student.phone}</td>
                        <td>{student.course}</td>
                        <td>
                          <span className={`status-badge ${student.status?.toLowerCase()}`}>
                            {student.status || 'Not Answered'}
                          </span>
                        </td>
                        <td>
                          <span className={`payment-badge ${student.paymentStatus?.toLowerCase()}`}>
                            {student.paymentStatus || 'Pending'}
                          </span>
                        </td>
                        <td>{new Date(student.updatedAt).toLocaleDateString()}</td>
                        <td>
                          <button className="btn-icon" title="View Details">👁️</button>
                          <button className="btn-icon" title="Call">📞</button>
                          <button className="btn-icon" title="Edit">✏️</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="empty-state">
                        <p>No students found matching your criteria</p>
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
              <span className="summary-label">Interested</span>
              <span className="summary-value">{students.filter(s => s.status === 'Interested').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Not Interested</span>
              <span className="summary-value">{students.filter(s => s.status === 'Not Interested').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Follow-up</span>
              <span className="summary-value">{students.filter(s => s.status === 'Follow-up').length}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Payment Pending</span>
              <span className="summary-value">{students.filter(s => s.paymentStatus === 'Pending').length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentsPage;
