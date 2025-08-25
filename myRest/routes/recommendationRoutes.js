const express = require('express');
const router = express.Router();
const recommendationController = require('../controllers/recommendationController');
const auth = require('../middleware/auth');

// @route   POST /api/recommendations
// @desc    Get fashion recommendations
// @access  Private
router.post('/', auth, recommendationController.getRecommendation);

// @route   GET /api/recommendations
// @desc    Get recommendation history
// @access  Private
router.get('/', auth, recommendationController.getHistory);

// @route   GET /api/recommendations/:id
// @desc    Get single recommendation by ID
// @access  Private
router.get('/:id', auth, recommendationController.getRecommendationById);

module.exports = router;
