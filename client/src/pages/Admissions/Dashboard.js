import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

function AdmissionsDashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formData, setFormData] = useState({ status: '', notes: '', paymentDetails: '' });
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, studentsRes] = await Promise.all([
        axios.get('http://localhost:5001/api/admissions/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5001/api/admissions/students', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setStats(statsRes.data);
      setStudents(studentsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleUpdateStudent = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5001/api/admissions/students/${selectedStudent.id}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSelectedStudent(null);
      fetchData();
    } catch (error) {
      console.error('Error updating student:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { label: 'Dashboard', path: '/admissions' },
    { label: 'Students', path: '/admissions/students' },
    { label: 'Follow-ups', path: '/admissions/followups' }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar title="Admissions Team" items={menuItems} />
      <div className="main-layout">
        <Header title="Admissions Dashboard" user={user} onLogout={handleLogout} />
        <div className="content">
          {stats && (
            <div className="dashboard-grid">
              <div className="stat-card">
                <div className="stat-label">Calls Today</div>
                <div className="stat-value">{stats.callsToday}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Follow-ups Pending</div>
                <div className="stat-value">{stats.followUpsPending}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Payments Collected</div>
                <div className="stat-value">{stats.paymentsCollected}</div>
              </div>
            </div>
          )}

          <div className="card">
            <div className="card-title">Students</div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.status}</td>
                      <td>{student.paymentDetails}</td>
                      <td>
                        <button
                          className="btn btn-secondary"
                          onClick={() => {
                            setSelectedStudent(student);
                            setFormData({
                              status: student.status || '',
                              notes: student.notes || '',
                              paymentDetails: student.paymentDetails || ''
                            });
                          }}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {selectedStudent && (
            <div className="card">
              <div className="card-title">Update Student: {selectedStudent.name}</div>
              <form onSubmit={handleUpdateStudent}>
                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="Not Answered">Not Answered</option>
                    <option value="Interested">Interested</option>
                    <option value="Not Interested">Not Interested</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Payment Pending">Payment Pending</option>
                    <option value="Payment Completed">Payment Completed</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows="4"
                  />
                </div>
                <div className="form-group">
                  <label>Payment Details</label>
                  <input
                    type="text"
                    value={formData.paymentDetails}
                    onChange={(e) => setFormData({ ...formData, paymentDetails: e.target.value })}
                    placeholder="Advance / Full"
                  />
                </div>
                <button type="submit" className="btn btn-primary">Update</button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedStudent(null)}
                >
                  Cancel
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdmissionsDashboard;
