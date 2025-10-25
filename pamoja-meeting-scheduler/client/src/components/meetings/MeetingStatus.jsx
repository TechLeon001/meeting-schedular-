import React from 'react';

const MeetingStatus = ({ status }) => {
    const renderStatusMessage = () => {
        switch (status) {
            case 'upcoming':
                return <p>This meeting is scheduled for the future.</p>;
            case 'ongoing':
                return <p>This meeting is currently in progress.</p>;
            case 'completed':
                return <p>This meeting has already taken place.</p>;
            default:
                return <p>Status unknown.</p>;
        }
    };

    return (
        <div className="meeting-status">
            <h2>Meeting Status</h2>
            {renderStatusMessage()}
        </div>
    );
};

export default MeetingStatus;