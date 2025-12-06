const express = require('express');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Mock data
const mockActivityLogs = [];

router.get('/', authMiddleware, (req, res) => {
  try {
    res.json(mockActivityLogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authMiddleware, (req, res) => {
  try {
    const log = {
      id: String(mockActivityLogs.length + 1),
      ...req.body,
      timestamp: new Date()
    };
    mockActivityLogs.push(log);
    res.json(log);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
