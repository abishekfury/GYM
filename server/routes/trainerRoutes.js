const express = require('express');
const router = express.Router();
const { createTrainer, getTrainers } = require('../controllers/trainerController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// Create a new trainer profile (Admin only)
router.post('/', protect, restrictTo('admin'), createTrainer);

// Get all trainer profiles (Admin and Trainers only)
router.get('/', protect, restrictTo('admin', 'trainer'), getTrainers);

module.exports = router; 