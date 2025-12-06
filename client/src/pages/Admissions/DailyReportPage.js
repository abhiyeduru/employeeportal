import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './DailyReportPage.css';

function DailyReportPage({ user }) {
  const [workedToday, setWorkedToday] = useState('yes');
  const [totalCalls, setTotalCalls] = useState('');
  const [interestedLeads, setInterestedLeads] = useState('');
  const [notAnswered, setNotAnswered] = useState('');
  const [notInterested, setNotInterested] = useState('');
  const [followUpsUpdated, setFollowUpsUpdated] = useState('');
  const [paymentsCollected, setPaymentsCollected] = useState('');
  const [summary, setSummary] = useState('');
  const [reports, setReports] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admissions/daily-reports', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReports(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error fetching reports:', error);
      setReports([]);
    }
  };

  const handleSubmitReport = async (e) => {
    e.preventDefault();
    if (workedToday === 'yes' && !totalCalls) {
      setError('Please fill all required fields');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/admissions/daily-reports', {
        date: new Date().toISOString().split('T')[0],
        workedToday,
        totalCalls: parseInt(totalCalls) || 0,
        interestedLeads: parseInt(interestedLeads) || 0,
        notAnswered: parseInt(notAnswered) || 0,
        notInterested: parseInt(notInterested) || 0,
        followUpsUpdated: parseInt(followUpsUpdated) || 0,
        paymentsCollected: parseInt(paymentsCollected) || 0,
        summary,
        submittedAt: new Date()
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccess('Daily report submitted successfully');
      setWorkedToday('yes');
      setTotalCalls('');
      setInterestedLeads('');
      setNotAnswered('');
      setNotInterested('');
      setFollowUpsUpdated('');
      setPaymentsCollected('');
      setSummary('');
      fetchReports();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Error submitting report');
    }
  };

  return (
    <div className="daily-report-container">
      <div className="report-header">
        <h1>📝 Daily Work Report</h1>
        <p>Submit your daily work summary</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="report-layout">
        {/* Report Form */}
        <div className="report-form-section">
          <form onSubmit={handleSubmitReport} className="report-form">
            <div className="form-group">
              <label>Did you work today? *</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    value="yes"
                    checked={workedToday === 'yes'}
                    onChange={(e) => setWorkedToday(e.target.value)}
                  />
                  ✅ Yes
                </label>
                <label>
                  <input
                    type="radio"
                    value="no"
                    checked={workedToday === 'no'}
                    onChange={(e) => setWorkedToday(e.target.value)}
                  />
                  ❌ No
                </label>
              </div>
            </div>

            {workedToday === 'yes' && (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label>Total Calls Made *</label>
                    <input
                      type="number"
                      value={totalCalls}
                      onChange={(e) => setTotalCalls(e.target.value)}
                      placeholder="0"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Interested Leads</label>
                    <input
                      type="number"
                      value={interestedLeads}
                      onChange={(e) => setInterestedLeads(e.target.value)}
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Not Answered</label>
                    <input
                      type="number"
                      value={notAnswered}
                      onChange={(e) => setNotAnswered(e.target.value)}
                      placeholder="0"
                    />
                  </div>
                  <div className="form-group">
                    <label>Not Interested</label>
                    <input
                      type="number"
                      value={notInterested}
                      onChange={(e) => setNotInterested(e.target.value)}
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Follow-Ups Updated</label>
                    <input
                      type="number"
                      value={followUpsUpdated}
                      onChange={(e) => setFollowUpsUpdated(e.target.value)}
                      placeholder="0"
                    />
                  </div>
                  <div className="form-group">
                    <label>Payments Collected (₹)</label>
                    <input
                      type="number"
                      value={paymentsCollected}
                      onChange={(e) => setPaymentsCollected(e.target.value)}
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Summary of the Day</label>
                  <textarea
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Write a brief summary of your work today..."
                    rows="4"
                  />
                </div>
              </>
            )}

            <button type="submit" className="btn btn-primary">📤 Submit Report</button>
          </form>
        </div>

        {/* Reports History */}
        <div className="reports-history-section">
          <h2>📋 Previous Reports</h2>
          {reports.length > 0 ? (
            <div className="reports-list">
              {reports.map((report, idx) => (
                <div key={idx} className="report-card">
                  <div className="report-date">
                    📅 {new Date(report.submittedAt).toLocaleDateString()}
                  </div>
                  <div className="report-status">
                    {report.workedToday === 'yes' ? '✅ Worked' : '❌ Off'}
                  </div>
                  {report.workedToday === 'yes' && (
                    <>
                      <div className="report-stat">
                        <span>📞 Calls:</span>
                        <strong>{report.totalCalls}</strong>
                      </div>
                      <div className="report-stat">
                        <span>✅ Interested:</span>
                        <strong>{report.interestedLeads}</strong>
                      </div>
                      <div className="report-stat">
                        <span>💳 Payments:</span>
                        <strong>₹{report.paymentsCollected}</strong>
                      </div>
                      {report.summary && (
                        <div className="report-summary">
                          <strong>Summary:</strong>
                          <p>{report.summary}</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">No reports submitted yet</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DailyReportPage;
