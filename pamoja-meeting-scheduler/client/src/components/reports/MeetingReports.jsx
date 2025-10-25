import React, { useEffect, useState } from 'react';
import meetingService from '../../services/meeting.service';

const MeetingReports = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await meetingService.getMeetingReports();
                setReports(response.data);
            } catch (error) {
                console.error('Error fetching meeting reports:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    if (loading) {
        return <div>Loading reports...</div>;
    }

    return (
        <div>
            <h2>Meeting Reports</h2>
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Organizer</th>
                    </tr>
                </thead>
                <tbody>
                    {reports.map((report) => (
                        <tr key={report.id}>
                            <td>{report.title}</td>
                            <td>{report.date}</td>
                            <td>{report.time}</td>
                            <td>{report.organizer}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MeetingReports;