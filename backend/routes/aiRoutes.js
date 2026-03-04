const express = require('express');
const router = express.Router();
const { getAiInsight } = require('../controllers/aiController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   GET /api/ai/insight
// @desc    Generate generic insight without score
// @access  Private
router.get('/insight', authMiddleware, getAiInsight);

module.exports = router;
