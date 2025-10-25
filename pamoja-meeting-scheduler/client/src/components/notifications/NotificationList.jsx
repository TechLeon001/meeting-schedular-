import React, { useEffect, useState } from 'react';
import notificationService from '../../services/notification.service';

const NotificationList = () => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const response = await notificationService.getNotifications();
                setNotifications(response.data);
            } catch (error) {
                console.error('Error fetching notifications:', error);
            }
        };

        fetchNotifications();
    }, []);

    return (
        <div>
            <h2>Notifications</h2>
            <ul>
                {notifications.map((notification) => (
                    <li key={notification.id}>
                        {notification.message} - {new Date(notification.createdAt).toLocaleString()}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default NotificationList;