const express = require('express');
const router = express.Router();
const { createMembership, getMemberships } = require('../controllers/membershipController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// Create a new membership plan (Admin only)
router.post('/', protect, restrictTo('admin'), createMembership);

// Get all membership plans (All users)
router.get('/', protect, getMemberships);

module.exports = router;