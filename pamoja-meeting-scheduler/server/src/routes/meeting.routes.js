const express = require('express');
const router = express.Router();
const meetingController = require('../controllers/meeting.controller');

// Route to create a new meeting
router.post('/', meetingController.createMeeting);

// Route to get all meetings
router.get('/', meetingController.getAllMeetings);

// Route to get a specific meeting by ID
router.get('/:id', meetingController.getMeetingById);

// Route to update a meeting by ID
router.put('/:id', meetingController.updateMeeting);

// Route to delete a meeting by ID
router.delete('/:id', meetingController.deleteMeeting);

module.exports = router;