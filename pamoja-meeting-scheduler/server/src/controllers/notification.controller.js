const Notification = require('../models/notification.model');

// Create and send a new notification
exports.createNotification = async (req, res) => {
    try {
        const notification = new Notification({
            message: req.body.message,
            timeCreated: new Date()
        });
        await notification.save();
        res.status(201).send(notification);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// Retrieve all notifications
exports.getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find();
        res.status(200).send(notifications);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// Delete a notification by ID
exports.deleteNotification = async (req, res) => {
    try {
        const notification = await Notification.findByIdAndDelete(req.params.id);
        if (!notification) {
            return res.status(404).send({ message: 'Notification not found' });
        }
        res.status(200).send({ message: 'Notification deleted successfully' });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};