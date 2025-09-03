const express = require('express');
const router = express.Router();
const { createClass, getClasses } = require('../controllers/classController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// Create a new class (Trainer only)
router.post('/', protect, restrictTo('trainer'), createClass);

// Get all classes (All users)
router.get('/', protect, getClasses);

module.exports = router;