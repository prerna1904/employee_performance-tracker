const express = require('express');
const prisma = require('../prismaClient');
const router = express.Router();

// GET ALL EMPLOYEES
router.get('/employees', async (req, res) => {
  try {
    const employees = await prisma.user.findMany({
      where: { role: 'employee' },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json({ employees });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET ALL ATTENDANCE LOGS
router.get('/attendance', async (req, res) => {
  try {
    const logs = await prisma.attendanceLog.findMany({
      orderBy: { checkIn: 'desc' },
      take: 50
    });
    res.json({ logs });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET ALL PERFORMANCE LOGS
router.get('/performance', async (req, res) => {
  try {
    const logs = await prisma.performanceEntry.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50
    });
    res.json({ logs });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET ALL GOALS
router.get('/goals', async (req, res) => {
  try {
    const goals = await prisma.goal.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json({ goals });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET STATS SUMMARY
router.get('/stats', async (req, res) => {
  try {
    const totalEmployees = await prisma.user.count({ where: { role: 'employee' } });
    const totalAttendance = await prisma.attendanceLog.count();
    const totalPerformance = await prisma.performanceEntry.count();
    const totalGoals = await prisma.goal.count();
    const completedGoals = await prisma.goal.count({ where: { progress: 100 } });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayAttendance = await prisma.attendanceLog.count({
      where: { checkIn: { gte: today, lt: tomorrow } }
    });

    const perfEntries = await prisma.performanceEntry.findMany({
      select: { rating: true }
    });
    const avgRating = perfEntries.length
      ? (perfEntries.reduce((sum, e) => sum + e.rating, 0) / perfEntries.length).toFixed(1)
      : 0;

    res.json({
      totalEmployees,
      totalAttendance,
      totalPerformance,
      totalGoals,
      completedGoals,
      todayAttendance,
      avgRating
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;