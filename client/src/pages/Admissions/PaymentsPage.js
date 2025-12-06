import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PaymentsPage.css';

function PaymentsPage({ user }) {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [paymentType, setPaymentType] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admissions/students', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudents(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error fetching students:', error);
      setStudents([]);
    }
  };

  const handleAddPayment = async (e) => {
    e.preventDefault();
    if (!selectedStudent || !paymentType || !amount) {
      setError('Please fill all required fields');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/admissions/payments', {
        studentId: selectedStudent.id,
        type: paymentType,
        amount: parseFloat(amount),
        mode: paymentMode,
        transactionId: transactionId,
        notes: notes,
        timestamp: new Date()
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccess('Payment added successfully');
      setPaymentType('');
      setAmount('');
      setPaymentMode('');
      setTransactionId('');
      setNotes('');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Error adding payment');
    }
  };

  const handleSelectStudent = (student) => {
    setSelectedStudent(student);
    setPaymentHistory(student.paymentHistory || []);
  };

  const calculateTotalPaid = () => {
    return paymentHistory.reduce((sum, payment) => sum + (payment.amount || 0), 0);
  };

  return (
    <div className="payments-container">
      <div className="payments-header">
        <h1>💰 Payment Management</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="payments-layout">
        {/* Student List */}
        <div className="student-list-section">
          <h2>Students</h2>
          <div className="student-list">
            {students.length > 0 ? (
              students.map(student => (
                <div
                  key={student.id}
                  className={`student-item ${selectedStudent?.id === student.id ? 'active' : ''}`}
                  onClick={() => handleSelectStudent(student)}
                >
                  <div className="student-name">{student.name}</div>
                  <div className="student-phone">{student.phone}</div>
                  <div className="payment-status">
                    {student.paymentStatus === 'completed' ? '✅ Paid' : '⏳ Pending'}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">No students</div>
            )}
          </div>
        </div>

        {/* Payment Form */}
        <div className="payment-form-section">
          {selectedStudent ? (
            <>
              <div className="student-info">
                <h3>{selectedStudent.name}</h3>
                <p>📞 {selectedStudent.phone}</p>
                <p>📚 {selectedStudent.course}</p>
              </div>

              <form onSubmit={handleAddPayment} className="payment-form">
                <div className="form-group">
                  <label>Payment Type *</label>
                  <select
                    value={paymentType}
                    onChange={(e) => setPaymentType(e.target.value)}
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="advance">💳 Advance</option>
                    <option value="full">✅ Full Payment</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Amount (₹) *</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Payment Mode</label>
                  <select
                    value={paymentMode}
                    onChange={(e) => setPaymentMode(e.target.value)}
                  >
                    <option value="">Select Mode</option>
                    <option value="cash">💵 Cash</option>
                    <option value="upi">📱 UPI</option>
                    <option value="bank">🏦 Bank Transfer</option>
                    <option value="card">💳 Card</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Transaction ID</label>
                  <input
                    type="text"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="Transaction ID (if applicable)"
                  />
                </div>

                <div className="form-group">
                  <label>Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Additional notes..."
                    rows="3"
                  />
                </div>

                <button type="submit" className="btn btn-primary">💾 Add Payment</button>
              </form>
            </>
          ) : (
            <div className="empty-state">Select a student to add payment</div>
          )}
        </div>

        {/* Payment Summary */}
        <div className="payment-summary-section">
          <h2>Payment Summary</h2>
          {selectedStudent ? (
            <>
              <div className="summary-card">
                <div className="summary-label">Total Paid</div>
                <div className="summary-value">₹{calculateTotalPaid()}</div>
              </div>

              <div className="summary-card">
                <div className="summary-label">Pending Amount</div>
                <div className="summary-value">₹{selectedStudent.pendingAmount || 0}</div>
              </div>

              <div className="payment-history">
                <h3>Payment History</h3>
                {paymentHistory.length > 0 ? (
                  <div className="history-list">
                    {paymentHistory.map((payment, idx) => (
                      <div key={idx} className="history-item">
                        <div className="history-type">{payment.type}</div>
                        <div className="history-amount">₹{payment.amount}</div>
                        <div className="history-date">
                          {new Date(payment.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">No payment history</div>
                )}
              </div>
            </>
          ) : (
            <div className="empty-state">Select a student to view summary</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PaymentsPage;
