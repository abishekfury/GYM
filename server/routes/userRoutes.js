const express = require('express');
const router = express.Router();
const { getUserProfile, updateUserProfile } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

// Get user profile
router.get('/profile', protect, getUserProfile);

// Update user profile
router.put('/profile', protect, updateUserProfile);

router.get('/test-protect', protect, (req, res) => {
    res.status(200).json({ message: 'You are authorized', user: req.user });
});

module.exports = router;