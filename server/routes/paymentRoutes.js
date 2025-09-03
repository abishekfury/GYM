// filepath: /home/dld/spartans/server/routes/paymentRoutes.js
const express = require('express');
const router = express.Router();
const { createPayment, getPayments, updatePaymentStatus } = require('../controllers/paymentController');
const { protect } = require('../middlewares/authMiddleware');

// Create a payment (User only)
router.post('/', protect, createPayment);

// Get all payments for the logged-in user (User only)
router.get('/', protect, getPayments);

// Update payment status (Admin only)
router.patch('/status', protect, updatePaymentStatus);

module.exports = router;