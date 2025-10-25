const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');

// Route to get all notifications
router.get('/', notificationController.getAllNotifications);

// Route to create a new notification
router.post('/', notificationController.createNotification);

// Route to delete a notification by ID
router.delete('/:id', notificationController.deleteNotification);

module.exports = router;