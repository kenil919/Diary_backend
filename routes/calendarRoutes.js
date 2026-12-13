const express = require('express');
const router = express.Router();
const protect = require('../middleware/diaryMiddleware');
const { getEvents, createEvent, updateEvent, deleteEvent } = require('../controllers/calendarController');

router.get('/list', protect, getEvents);
router.post('/create', protect, createEvent);
router.put('/update/:id', protect, updateEvent);
router.delete('/delete/:id', protect, deleteEvent);

module.exports = router;
