import React, { useState } from 'react';
import meetingService from '../../services/meeting.service';

const CreateMeeting = () => {
    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [organizer, setOrganizer] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await meetingService.createMeeting({ title, date, time, organizer });
            setMessage('Meeting scheduled successfully!');
            setTitle('');
            setDate('');
            setTime('');
            setOrganizer('');
        } catch (error) {
            setMessage('Error scheduling meeting. Please try again.');
        }
    };

    return (
        <div>
            <h2>Create Meeting</h2>
            {message && <p>{message}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title:</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Date:</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Time:</label>
                    <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Organizer:</label>
                    <input
                        type="text"
                        value={organizer}
                        onChange={(e) => setOrganizer(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Schedule Meeting</button>
            </form>
        </div>
    );
};

export default CreateMeeting;