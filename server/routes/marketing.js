const express = require('express');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Mock data
const mockMarketing = [];

router.get('/', authMiddleware, (req, res) => {
  try {
    res.json(mockMarketing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authMiddleware, (req, res) => {
  try {
    const marketing = {
      id: String(mockMarketing.length + 1),
      ...req.body,
      createdAt: new Date()
    };
    mockMarketing.push(marketing);
    res.json(marketing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
