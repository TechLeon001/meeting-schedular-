import axios from 'axios';

const API_URL = 'http://localhost:5000/api/meetings/';

const createMeeting = async (meetingData) => {
    const response = await axios.post(API_URL, meetingData);
    return response.data;
};

const getMeetings = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

const updateMeeting = async (meetingId, meetingData) => {
    const response = await axios.put(`${API_URL}${meetingId}`, meetingData);
    return response.data;
};

const deleteMeeting = async (meetingId) => {
    const response = await axios.delete(`${API_URL}${meetingId}`);
    return response.data;
};

const getMeetingById = async (meetingId) => {
    const response = await axios.get(`${API_URL}${meetingId}`);
    return response.data;
};

export default {
    createMeeting,
    getMeetings,
    updateMeeting,
    deleteMeeting,
    getMeetingById,
};