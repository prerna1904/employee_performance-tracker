const express = require('express');
const router = express.Router();

const goals = [];

router.post('/add', (req, res) => {
  try {
    const { userId, userName, title, kpi, deadline } = req.body;

    const newGoal = {
      id: Date.now().toString(),
      userId,
      userName,
      title,
      kpi,
      deadline,
      progress: 0,
      createdAt: new Date()
    };

    goals.push(newGoal);
    res.status(201).json({ message: 'Goal added', goal: newGoal });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.patch('/progress/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { progress } = req.body;

    const goal = goals.find(g => g.id === id);
    if (!goal) return res.status(404).json({ message: 'Goal not found' });

    goal.progress = progress;
    res.json({ message: 'Progress updated', goal });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/my-goals/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const userGoals = goals.filter(g => g.userId === userId);
    res.json({ goals: userGoals });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;