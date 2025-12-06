const express = require('express');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Mock data
const mockAdmissions = [];

router.get('/', authMiddleware, (req, res) => {
  try {
    res.json(mockAdmissions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authMiddleware, (req, res) => {
  try {
    const admission = {
      id: String(mockAdmissions.length + 1),
      ...req.body,
      createdAt: new Date()
    };
    mockAdmissions.push(admission);
    res.json(admission);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
