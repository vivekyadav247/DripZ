const express = require('express');
const router = express.Router();
const styleController = require('../controllers/styleController');
const auth = require('../middleware/auth');

// @route   POST /api/style
// @desc    Update user's style preferences
// @access  Private
router.post('/', auth, styleController.updateStylePreference);

// @route   GET /api/style
// @desc    Get user's style preferences
// @access  Private
router.get('/', auth, styleController.getStylePreference);

module.exports = router;
