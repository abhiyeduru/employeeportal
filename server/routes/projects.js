const express = require('express');
const { db } = require('../index');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Create project
router.post('/', authMiddleware, roleMiddleware(['projects']), async (req, res) => {
  try {
    const { clientName, description, timeline, agreementUrl, status } = req.body;

    const projectRef = await db.collection('projects').add({
      clientName,
      description,
      timeline,
      agreementUrl,
      status: status || 'Active',
      createdBy: req.user.id,
      createdAt: new Date()
    });

    res.json({ id: projectRef.id, message: 'Project created' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all projects
router.get('/', authMiddleware, roleMiddleware(['projects']), async (req, res) => {
  try {
    const snapshot = await db.collection('projects')
      .where('createdBy', '==', req.user.id)
      .orderBy('createdAt', 'desc')
      .get();
    
    const projects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add payment
router.post('/:id/payment', authMiddleware, roleMiddleware(['projects']), async (req, res) => {
  try {
    const { amount, type } = req.body;

    const paymentRef = await db.collection('payments').add({
      projectId: req.params.id,
      amount,
      type,
      recordedBy: req.user.id,
      createdAt: new Date()
    });

    res.json({ id: paymentRef.id, message: 'Payment recorded' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get dashboard stats
router.get('/dashboard', authMiddleware, roleMiddleware(['projects']), async (req, res) => {
  try {
    const activeSnapshot = await db.collection('projects')
      .where('createdBy', '==', req.user.id)
      .where('status', '==', 'Active')
      .get();

    const completedSnapshot = await db.collection('projects')
      .where('createdBy', '==', req.user.id)
      .where('status', '==', 'Completed')
      .get();

    const paymentsSnapshot = await db.collection('payments')
      .where('recordedBy', '==', req.user.id)
      .get();

    let totalEarnings = 0;
    paymentsSnapshot.forEach(doc => {
      totalEarnings += doc.data().amount || 0;
    });

    res.json({
      activeProjects: activeSnapshot.size,
      completedProjects: completedSnapshot.size,
      totalEarnings
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
