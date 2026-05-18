const express = require('express');
const router = express.Router();

// Temporary in-memory storage
const attendanceLogs = [];

// CHECK IN
router.post('/checkin', (req, res) => {
  try {
    const { userId, userName } = req.body;

    // Check if already checked in today
    const today = new Date().toDateString();
    const existingLog = attendanceLogs.find(
      log => log.userId === userId && new Date(log.checkIn).toDateString() === today
    );

    if (existingLog && !existingLog.checkOut) {
      return res.status(400).json({ message: 'Already checked in today' });
    }

    const newLog = {
      id: Date.now().toString(),
      userId,
      userName,
      checkIn: new Date(),
      checkOut: null,
      hoursWorked: null,
      type: 'present'
    };

    attendanceLogs.push(newLog);
    res.status(201).json({ message: 'Checked in successfully', log: newLog });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// CHECK OUT
router.post('/checkout', (req, res) => {
  try {
    const { userId } = req.body;

    const today = new Date().toDateString();
    const log = attendanceLogs.find(
      log => log.userId === userId && new Date(log.checkIn).toDateString() === today && !log.checkOut
    );

    if (!log) {
      return res.status(400).json({ message: 'No active check-in found for today' });
    }

    log.checkOut = new Date();
    const diff = new Date(log.checkOut) - new Date(log.checkIn);
    log.hoursWorked = (diff / 1000 / 60 / 60).toFixed(2);

    res.json({ message: 'Checked out successfully', log });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET ALL LOGS FOR A USER
router.get('/my-logs/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const userLogs = attendanceLogs
      .filter(log => log.userId === userId)
      .sort((a, b) => new Date(b.checkIn) - new Date(a.checkIn));

    res.json({ logs: userLogs });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET ALL LOGS (for manager)
router.get('/all-logs', (req, res) => {
  try {
    const sorted = [...attendanceLogs].sort((a, b) => new Date(b.checkIn) - new Date(a.checkIn));
    res.json({ logs: sorted });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;