import React, { useEffect, useState } from 'react';
import { getMeetings } from '../../services/meeting.service';

const MeetingList = () => {
    const [meetings, setMeetings] = useState([]);

    useEffect(() => {
        const fetchMeetings = async () => {
            try {
                const data = await getMeetings();
                setMeetings(data);
            } catch (error) {
                console.error('Error fetching meetings:', error);
            }
        };

        fetchMeetings();
    }, []);

    return (
        <div>
            <h2>Scheduled Meetings</h2>
            <ul>
                {meetings.map(meeting => (
                    <li key={meeting.id}>
                        <h3>{meeting.title}</h3>
                        <p>Date: {new Date(meeting.date).toLocaleDateString()}</p>
                        <p>Time: {meeting.time}</p>
                        <p>Organizer: {meeting.organizer}</p>
                        <p>Status: {meeting.status}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default MeetingList;