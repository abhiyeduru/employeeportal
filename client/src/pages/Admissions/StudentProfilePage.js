import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import AdmissionsSidebar from '../../components/AdmissionsSidebar';
import AdminHeader from '../../components/AdminHeader';
import './StudentProfilePage.css';

function StudentProfilePage({ user }) {
  const { studentId } = useParams();
  const [student, setStudent] = useState(null);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [showNotesForm, setShowNotesForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [formData, setFormData] = useState({
    status: '',
    notes: '',
    followUpDate: ''
  });

  const [paymentData, setPaymentData] = useState({
    amount: '',
    type: 'Advance',
    reference: '',
    notes: ''
  });

  useEffect(() => {
    fetchStudent();
  }, [studentId]);

  const fetchStudent = async () => {
    try {
      const response = await axios.get(`http://localhost:5001/api/admissions/students/${studentId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudent(response.data);
      setFormData({
        status: response.data.status || '',
        notes: response.data.notes || '',
        followUpDate: response.data.followUpDate || ''
      });
    } catch (error) {
      console.error('Error fetching student:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5001/api/admissions/students/${studentId}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setShowUpdateForm(false);
      fetchStudent();
    } catch (error) {
      console.error('Error updating student:', error);
    }
  };

  const handleAddPayment = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:5001/api/admissions/students/${studentId}/payment`, paymentData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setShowPaymentForm(false);
      setPaymentData({ amount: '', type: 'Advance', reference: '', notes: '' });
      fetchStudent();
    } catch (error) {
      console.error('Error adding payment:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div className="admissions-loading">Loading student profile...</div>;
  }

  if (!student) {
    return <div className="admissions-loading">Student not found</div>;
  }

  return (
    <div className="admissions-layout">
      <AdmissionsSidebar />
      <div className="admissions-main">
        <AdminHeader user={user} onLogout={handleLogout} />
        
        <div className="admissions-content">
          <div className="profile-header">
            <button className="back-btn" onClick={() => navigate('/admissions/students')}>
              ← Back to Students
            </button>
            <h1>{student.name}</h1>
            <p>{student.course}</p>
          </div>

          <div className="profile-grid">
            {/* Basic Info */}
            <div className="profile-card">
              <h2>📋 Basic Information</h2>
              <div className="info-group">
                <div className="info-item">
                  <span className="info-label">Phone</span>
                  <span className="info-value">{student.phone}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email</span>
                  <span className="info-value">{student.email || 'N/A'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Course</span>
                  <span className="info-value">{student.course}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Lead Source</span>
                  <span className="info-value">{student.leadSource || 'N/A'}</span>
                </div>
              </div>
            </div>

            {/* Current Status */}
            <div className="profile-card">
              <h2>📊 Current Status</h2>
              <div className="status-display">
                <div className="status-item">
                  <span className="status-label">Call Status</span>
                  <span className={`status-badge ${student.status?.toLowerCase()}`}>
                    {student.status || 'Not Answered'}
                  </span>
                </div>
                <div className="status-item">
                  <span className="status-label">Payment Status</span>
                  <span className={`payment-badge ${student.paymentStatus?.toLowerCase()}`}>
                    {student.paymentStatus || 'Pending'}
                  </span>
                </div>
                <div className="status-item">
                  <span className="status-label">Last Updated</span>
                  <span className="info-value">{new Date(student.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
              <button className="btn-primary" onClick={() => setShowUpdateForm(!showUpdateForm)}>
                {showUpdateForm ? '✕ Cancel' : '✏️ Update Status'}
              </button>
            </div>

            {/* Payment Info */}
            <div className="profile-card">
              <h2>💰 Payment Information</h2>
              <div className="payment-info">
                <div className="payment-item">
                  <span className="payment-label">Total Paid</span>
                  <span className="payment-value">${student.totalPaid || 0}</span>
                </div>
                <div className="payment-item">
                  <span className="payment-label">Remaining</span>
                  <span className="payment-value">${student.remainingAmount || 0}</span>
                </div>
              </div>
              <button className="btn-primary" onClick={() => setShowPaymentForm(!showPaymentForm)}>
                {showPaymentForm ? '✕ Cancel' : '💳 Add Payment'}
              </button>
            </div>

            {/* Quick Actions */}
            <div className="profile-card">
              <h2>⚡ Quick Actions</h2>
              <div className="action-buttons">
                <button className="action-btn primary">📞 Call Now</button>
                <button className="action-btn secondary">📧 Send Email</button>
                <button className="action-btn secondary">💬 Send SMS</button>
              </div>
            </div>
          </div>

          {/* Update Status Form */}
          {showUpdateForm && (
            <div className="profile-card form-card">
              <h2>Update Call Status</h2>
              <form onSubmit={handleUpdateStatus} className="profile-form">
                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="Interested">😊 Interested</option>
                    <option value="Not Interested">❌ Not Interested</option>
                    <option value="Follow-up">⏰ Follow-up</option>
                    <option value="Not Answered">❓ Not Answered</option>
                    <option value="Busy">📞 Busy / Call Later</option>
                    <option value="Wrong Number">❌ Wrong Number</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Follow-up Date</label>
                  <input
                    type="date"
                    value={formData.followUpDate}
                    onChange={(e) => setFormData({ ...formData, followUpDate: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows="4"
                    placeholder="Add any notes about this call..."
                  />
                </div>

                <button type="submit" className="btn-primary">Update Status</button>
              </form>
            </div>
          )}

          {/* Payment Form */}
          {showPaymentForm && (
            <div className="profile-card form-card">
              <h2>Add Payment</h2>
              <form onSubmit={handleAddPayment} className="profile-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Amount</label>
                    <input
                      type="number"
                      value={paymentData.amount}
                      onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Payment Type</label>
                    <select
                      value={paymentData.type}
                      onChange={(e) => setPaymentData({ ...paymentData, type: e.target.value })}
                    >
                      <option value="Advance">Advance Payment</option>
                      <option value="Full">Full Payment</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Transaction Reference</label>
                  <input
                    type="text"
                    value={paymentData.reference}
                    onChange={(e) => setPaymentData({ ...paymentData, reference: e.target.value })}
                    placeholder="e.g., TXN123456"
                  />
                </div>

                <div className="form-group">
                  <label>Notes</label>
                  <textarea
                    value={paymentData.notes}
                    onChange={(e) => setPaymentData({ ...paymentData, notes: e.target.value })}
                    rows="3"
                    placeholder="Payment notes..."
                  />
                </div>

                <button type="submit" className="btn-primary">Record Payment</button>
              </form>
            </div>
          )}

          {/* Notes History */}
          <div className="profile-card">
            <h2>📝 Notes History</h2>
            <div className="notes-list">
              {student.notesHistory && student.notesHistory.length > 0 ? (
                student.notesHistory.map((note, index) => (
                  <div key={index} className="note-item">
                    <div className="note-header">
                      <span className="note-date">{new Date(note.date).toLocaleDateString()}</span>
                      <span className="note-author">{note.author}</span>
                    </div>
                    <p className="note-text">{note.text}</p>
                  </div>
                ))
              ) : (
                <p className="empty-message">No notes yet</p>
              )}
            </div>
          </div>

          {/* Payment History */}
          <div className="profile-card">
            <h2>💳 Payment History</h2>
            <div className="payment-list">
              {student.paymentHistory && student.paymentHistory.length > 0 ? (
                student.paymentHistory.map((payment, index) => (
                  <div key={index} className="payment-item-history">
                    <div className="payment-header">
                      <span className="payment-date">{new Date(payment.date).toLocaleDateString()}</span>
                      <span className="payment-amount">${payment.amount}</span>
                    </div>
                    <p className="payment-type">{payment.type} Payment</p>
                  </div>
                ))
              ) : (
                <p className="empty-message">No payments yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentProfilePage;
