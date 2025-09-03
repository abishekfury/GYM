const Notification = require('../models/Notification');
const logger = require('../utils/logger');

// Create a notification
exports.createNotification = async (req, res) => {
    const { userId, message, type } = req.body;

    try {
        const newNotification = new Notification({
            user: userId,
            message,
            type,
        });

        await newNotification.save();
        logger.info(`Notification created for user ${userId}: ${message}`); // Log success
        res.status(201).json({ message: 'Notification created successfully', notification: newNotification });
    } catch (error) {
        logger.error(`Error creating notification: ${error.message}`); // Log error
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get all notifications for the logged-in user
exports.getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json(notifications);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Mark a notification as read - FIXED
exports.markAsRead = async (req, res) => {
    const notificationId = req.params.id; // FIXED: Correct syntax

    try {
        const notification = await Notification.findById(notificationId);
        if (!notification) {
            return res.status(404).json({ message: 'Notification not found' });
        }

        // Check if the notification belongs to the logged-in user (optional security check)
        if (notification.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You are not authorized to mark this notification as read' });
        }

        notification.isRead = true;
        await notification.save();

        res.status(200).json({ message: 'Notification marked as read', notification });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};