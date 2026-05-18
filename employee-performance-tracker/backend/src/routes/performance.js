const express = require('express');
const router = express.Router();

const performanceLogs = [];

// ADD PERFORMANCE ENTRY
router.post('/add', (req, res) => {
  try {
    const { userId, userName, tasks, hoursSpent, rating, date } = req.body;

    const newEntry = {
      id: Date.now().toString(),
      userId,
      userName,
      tasks,
      hoursSpent,
      rating,
      date: date || new Date(),
      managerNote: null,
      createdAt: new Date()
    };

    performanceLogs.push(newEntry);
    res.status(201).json({ message: 'Performance entry added', entry: newEntry });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET MY PERFORMANCE LOGS
router.get('/my-logs/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const logs = performanceLogs
      .filter(log => log.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ logs });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET ALL LOGS (manager)
router.get('/all-logs', (req, res) => {
  try {
    const sorted = [...performanceLogs].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ logs: sorted });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;