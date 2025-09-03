const express = require('express');
const router = express.Router();
const { createNotification, getNotifications, markAsRead } = require('../controllers/notificationController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// Create a notification (Admin only)
router.post('/', protect, restrictTo('admin'), createNotification);

// Get all notifications for the logged-in user (Member only)
router.get('/', protect, restrictTo('member'), getNotifications);

// Mark a notification as read (Member only) - FIXED parameter name
router.patch('/:id/read', protect, restrictTo('member'), markAsRead);

module.exports = router;