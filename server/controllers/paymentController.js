// filepath: /home/dld/spartans/server/controllers/paymentController.js
const Payment = require('../models/Payment');
const Subscription = require('../models/Subscription');

// Create a payment for a subscription
exports.createPayment = async (req, res) => {
    const { subscriptionId, amount } = req.body;

    try {
        const subscription = await Subscription.findById(subscriptionId);
        if (!subscription) {
            return res.status(404).json({ message: 'Subscription not found' });
        }

        const newPayment = new Payment({
            user: req.user._id,
            subscription: subscriptionId,
            amount,
            status: 'pending',
        });

        await newPayment.save();
        res.status(201).json({ message: 'Payment created successfully', payment: newPayment });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get all payments for the logged-in user
exports.getPayments = async (req, res) => {
    try {
        const payments = await Payment.find({ user: req.user._id }).populate('subscription', 'membership');
        res.status(200).json(payments);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Update payment status
exports.updatePaymentStatus = async (req, res) => {
    const { paymentId, status } = req.body;

    try {
        const payment = await Payment.findById(paymentId);
        if (!payment) {
            return res.status(404).json({ message: 'Payment not found' });
        }

        payment.status = status;
        await payment.save();

        res.status(200).json({ message: 'Payment status updated successfully', payment });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};