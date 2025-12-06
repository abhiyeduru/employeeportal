const express = require('express');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Mock data storage
const mockContent = [];
const mockAnalytics = [];
const mockReports = [];
const mockLogs = [];

// Upload reel
router.post('/upload-reel', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    const { title, platforms, caption, hashtags, category, dateOfPosting, likes, comments, shares, reach, saves } = req.body;

    const content = {
      id: String(mockContent.length + 1),
      type: 'reel',
      title,
      platforms: JSON.parse(platforms || '[]'),
      caption,
      hashtags,
      category,
      date: dateOfPosting,
      likes: parseInt(likes) || 0,
      comments: parseInt(comments) || 0,
      shares: parseInt(shares) || 0,
      reach: parseInt(reach) || 0,
      saves: parseInt(saves) || 0,
      uploadedBy: req.user.id,
      uploadedAt: new Date()
    };

    mockContent.push(content);
    mockLogs.push({
      id: String(mockLogs.length + 1),
      action: 'Reel Uploaded',
      contentName: title,
      platform: platforms,
      employee: req.user.name,
      timestamp: new Date().toLocaleString()
    });

    res.json({ id: content.id, message: 'Reel uploaded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload poster
router.post('/upload-poster', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    const { title, platforms, caption, tags, campaignName, dateOfPosting } = req.body;

    const content = {
      id: String(mockContent.length + 1),
      type: 'poster',
      title,
      platforms: JSON.parse(platforms || '[]'),
      caption,
      tags,
      campaignName,
      date: dateOfPosting,
      likes: 0,
      comments: 0,
      uploadedBy: req.user.id,
      uploadedAt: new Date()
    };

    mockContent.push(content);
    mockLogs.push({
      id: String(mockLogs.length + 1),
      action: 'Poster Uploaded',
      contentName: title,
      platform: platforms,
      employee: req.user.name,
      timestamp: new Date().toLocaleString()
    });

    res.json({ id: content.id, message: 'Poster uploaded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all content
router.get('/content', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    res.json(mockContent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete content
router.delete('/content/:id', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    const index = mockContent.findIndex(c => c.id === req.params.id);
    if (index > -1) {
      mockContent.splice(index, 1);
      res.json({ message: 'Content deleted' });
    } else {
      res.status(404).json({ error: 'Content not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get analytics
router.get('/analytics', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    res.json(mockAnalytics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add analytics
router.post('/analytics', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    const { contentTitle, platform, likes, comments, shares, saves, reach, impressions, engagementRate, date } = req.body;

    const analytics = {
      id: String(mockAnalytics.length + 1),
      contentTitle,
      platform,
      likes: parseInt(likes) || 0,
      comments: parseInt(comments) || 0,
      shares: parseInt(shares) || 0,
      saves: parseInt(saves) || 0,
      reach: parseInt(reach) || 0,
      impressions: parseInt(impressions) || 0,
      engagementRate: parseFloat(engagementRate) || 0,
      date
    };

    mockAnalytics.push(analytics);
    mockLogs.push({
      id: String(mockLogs.length + 1),
      action: 'Performance Updated',
      contentName: contentTitle,
      platform,
      employee: req.user.name,
      timestamp: new Date().toLocaleString()
    });

    res.json({ id: analytics.id, message: 'Analytics added' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get library
router.get('/library', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    res.json(mockContent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get daily reports
router.get('/daily-reports', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    res.json(mockReports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add daily report
router.post('/daily-reports', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    const { workedToday, reelsUploaded, postersUploaded, performanceUpdated, hoursWorked, summary, date } = req.body;

    const report = {
      id: String(mockReports.length + 1),
      workedToday,
      reelsUploaded: parseInt(reelsUploaded) || 0,
      postersUploaded: parseInt(postersUploaded) || 0,
      performanceUpdated,
      hoursWorked: parseInt(hoursWorked) || 0,
      summary,
      date,
      employee: req.user.name
    };

    mockReports.push(report);
    mockLogs.push({
      id: String(mockLogs.length + 1),
      action: 'Report Submitted',
      contentName: `Daily Report - ${date}`,
      employee: req.user.name,
      timestamp: new Date().toLocaleString()
    });

    res.json({ id: report.id, message: 'Report submitted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get activity logs
router.get('/activity-logs', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    res.json(mockLogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get dashboard
router.get('/dashboard', authMiddleware, roleMiddleware(['social-media']), async (req, res) => {
  try {
    res.json({
      reelsUploadedToday: 2,
      postersUploadedToday: 3,
      totalContentMonth: 45,
      bestPerformingReel: 'Course Promo #5',
      platformsActive: 5,
      engagementToday: 1250
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
