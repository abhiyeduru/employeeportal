import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CallStatusPage.css';

function CallStatusPage({ user }) {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [callStatus, setCallStatus] = useState('');
  const [callNotes, setCallNotes] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [callHistory, setCallHistory] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchAssignedStudents();
  }, []);

  const fetchAssignedStudents = async () => {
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

  const handleUpdateCallStatus = async (e) => {
    e.preventDefault();
    if (!selectedStudent || !callStatus) {
      setError('Please select a student and call status');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/admissions/call-status', {
        studentId: selectedStudent.id,
        status: callStatus,
        notes: callNotes,
        followUpDate: followUpDate,
        timestamp: new Date()
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccess('Call status updated successfully');
      setCallStatus('');
      setCallNotes('');
      setFollowUpDate('');
      setSelectedStudent(null);
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Error updating call status');
    }
  };

  const handleSelectStudent = (student) => {
    setSelectedStudent(student);
    setCallHistory(student.callHistory || []);
  };

  return (
    <div className="call-status-container">
      <div className="call-status-header">
        <h1>📞 Call Status Management</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="call-status-layout">
        {/* Student List */}
        <div className="student-list-section">
          <h2>Assigned Students</h2>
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
                  <div className="student-status">{student.status}</div>
                </div>
              ))
            ) : (
              <div className="empty-state">No students assigned</div>
            )}
          </div>
        </div>

        {/* Call Status Form */}
        <div className="call-form-section">
          {selectedStudent ? (
            <>
              <div className="student-info">
                <h3>{selectedStudent.name}</h3>
                <p>📞 {selectedStudent.phone}</p>
                <p>📚 {selectedStudent.course}</p>
              </div>

              <form onSubmit={handleUpdateCallStatus} className="call-form">
                <div className="form-group">
                  <label>Call Status *</label>
                  <select
                    value={callStatus}
                    onChange={(e) => setCallStatus(e.target.value)}
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="interested">✅ Interested</option>
                    <option value="not-interested">❌ Not Interested</option>
                    <option value="not-answered">📵 Not Answered</option>
                    <option value="busy">⏳ Busy / Call Later</option>
                    <option value="switched-off">📴 Switched Off</option>
                    <option value="wrong-number">❓ Wrong Number</option>
                    <option value="follow-up">📋 Follow-Up</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Call Notes</label>
                  <textarea
                    value={callNotes}
                    onChange={(e) => setCallNotes(e.target.value)}
                    placeholder="Summary of conversation, student doubts, follow-up reason..."
                    rows="4"
                  />
                </div>

                <div className="form-group">
                  <label>Next Follow-Up Date/Time</label>
                  <input
                    type="datetime-local"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">📞 Update Call Status</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setSelectedStudent(null)}>Clear</button>
                </div>
              </form>

              {/* Quick Actions */}
              <div className="quick-actions">
                <button className="btn btn-action">📱 Call Now</button>
                <button className="btn btn-action">✅ Mark Completed</button>
                <button className="btn btn-action">⏰ Call Later</button>
              </div>
            </>
          ) : (
            <div className="empty-state">Select a student to update call status</div>
          )}
        </div>

        {/* Call History */}
        <div className="call-history-section">
          <h2>Call History</h2>
          {callHistory.length > 0 ? (
            <div className="history-list">
              {callHistory.map((call, idx) => (
                <div key={idx} className="history-item">
                  <div className="history-date">{new Date(call.timestamp).toLocaleDateString()}</div>
                  <div className="history-status">{call.status}</div>
                  <div className="history-notes">{call.notes}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">No call history</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CallStatusPage;
