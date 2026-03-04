const express = require('express');
const router = express.Router();
const { addHabitEntry, getAllHabitEntries, getWeeklySummary } = require('../controllers/habitController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST /api/habit/add
// @desc    Add a habit entry for a date
// @access  Private
router.post('/add', authMiddleware, addHabitEntry);

// @route   GET /api/habit/all
// @desc    Get all habit entries for user
// @access  Private
router.get('/all', authMiddleware, getAllHabitEntries);

// @route   GET /api/habit/weekly-summary
// @desc    Weekly summary
// @access  Private
router.get('/weekly-summary', authMiddleware, getWeeklySummary);

module.exports = router;
