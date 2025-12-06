const express = require('express');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Mock data
const mockCallLogs = [];
const mockPayments = [];
const mockDailyReports = [];
const mockActivityLogs = [];
const mockNotifications = [];
const mockStudents = [];

// Call Status endpoints
router.get('/call-status', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    res.json(mockCallLogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/call-status', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    const callLog = {
      id: String(mockCallLogs.length + 1),
      ...req.body,
      employeeId: req.user.id,
      createdAt: new Date()
    };
    mockCallLogs.push(callLog);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'CALL_UPDATED',
      studentName: req.body.studentName,
      description: `Updated call status for ${req.body.studentName}`,
      timestamp: new Date()
    });
    res.json(callLog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Payments endpoints
router.get('/payments', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    res.json(mockPayments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/payments', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    const payment = {
      id: String(mockPayments.length + 1),
      ...req.body,
      employeeId: req.user.id,
      createdAt: new Date()
    };
    mockPayments.push(payment);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'PAYMENT_ADDED',
      amount: req.body.amount,
      description: `Added payment of ₹${req.body.amount}`,
      timestamp: new Date()
    });
    res.json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Daily Reports endpoints
router.get('/daily-reports', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    res.json(mockDailyReports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/daily-reports', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    const report = {
      id: String(mockDailyReports.length + 1),
      ...req.body,
      employeeId: req.user.id,
      submittedAt: new Date()
    };
    mockDailyReports.push(report);
    mockActivityLogs.push({
      id: String(mockActivityLogs.length + 1),
      type: 'REPORT_SUBMITTED',
      description: 'Submitted daily work report',
      timestamp: new Date()
    });
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Activity Logs endpoints
router.get('/activity-logs', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    const employeeLogs = mockActivityLogs.filter(log => log.employeeId === req.user.id);
    res.json(employeeLogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Notifications endpoints
router.get('/notifications', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    const employeeNotifications = mockNotifications.filter(n => n.employeeId === req.user.id);
    res.json(employeeNotifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/notifications/:id/read', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    const notif = mockNotifications.find(n => n.id === req.params.id);
    if (notif) {
      notif.read = true;
    }
    res.json({ message: 'Notification marked as read' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/notifications', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    const index = mockNotifications.findIndex(n => n.employeeId === req.user.id);
    if (index !== -1) {
      mockNotifications.splice(index, 1);
    }
    res.json({ message: 'Notifications cleared' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Profile endpoints
router.put('/profile', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/change-password', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/availability', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    res.json({ message: 'Availability status updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/profile-picture', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    res.json({ message: 'Profile picture updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Students endpoints
router.get('/students', authMiddleware, roleMiddleware(['admissions']), (req, res) => {
  try {
    res.json(mockStudents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
