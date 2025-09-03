const express = require('express');
const router = express.Router();
const { subscribeMembership, getSubscriptions, cancelSubscription } = require('../controllers/subscriptionController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

// Subscribe to a membership (Member only)
router.post('/', protect, restrictTo('member'), subscribeMembership);

// Get all subscriptions for the logged-in user (Member only)
router.get('/', protect, restrictTo('member'), getSubscriptions);

// Cancel a subscription (Member only) - FIXED parameter name
router.patch('/:id/cancel', protect, restrictTo('member'), cancelSubscription);

module.exports = router;