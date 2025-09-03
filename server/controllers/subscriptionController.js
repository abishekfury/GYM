const Subscription = require('../models/Subscription');
const Membership = require('../models/Membership');

exports.subscribeMembership = async (req, res) => {
    const { membershipId, endDate } = req.body;

    try {
        const membership = await Membership.findById(membershipId);
        if (!membership) {
            return res.status(404).json({ message: 'Membership not found' });
        }

        const newSubscription = new Subscription({
            user: req.user._id,
            membership: membershipId,
            endDate,
        });

        await newSubscription.save();
        res.status(201).json({ message: 'Subscription created successfully', subscription: newSubscription });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get all subscriptions for the logged-in user
exports.getSubscriptions = async (req, res) => {
    try {
        const subscriptions = await Subscription.find({ user: req.user._id }).populate('membership', 'name price duration features');
        res.status(200).json(subscriptions);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Cancel a subscription
exports.cancelSubscription = async (req, res) => {
    const subscriptionId = req.params.id; // FIXED: removed destructuring

    try {
        const subscription = await Subscription.findById(subscriptionId);

        if (!subscription) {
            return res.status(404).json({ message: 'Subscription not found' });
        }

        // Check if the subscription belongs to the logged-in user
        if (subscription.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You are not authorized to cancel this subscription' });
        }

        // Update the subscription status to 'cancelled'
        subscription.status = 'cancelled';
        await subscription.save();

        res.status(200).json({ message: 'Subscription cancelled successfully', subscription });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};