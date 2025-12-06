const express = require('express');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Mock data
const mockContent = [];

router.get('/', authMiddleware, (req, res) => {
  try {
    res.json(mockContent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authMiddleware, (req, res) => {
  try {
    const content = {
      id: String(mockContent.length + 1),
      ...req.body,
      createdAt: new Date()
    };
    mockContent.push(content);
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
