const axios = require('axios');

const API_URL = 'http://localhost:5000/api/notifications/';

// Function to send a notification
const sendNotification = async (notificationData) => {
    try {
        const response = await axios.post(`${API_URL}send`, notificationData);
        return response.data;
    } catch (error) {
        throw new Error('Error sending notification: ' + error.message);
    }
};

// Function to retrieve notifications
const getNotifications = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        throw new Error('Error retrieving notifications: ' + error.message);
    }
};

module.exports = {
    sendNotification,
    getNotifications,
};