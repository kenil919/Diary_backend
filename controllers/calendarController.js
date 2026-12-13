const CalendarEvent = require('../models/CalendarEvent');

const getEvents = async (req, res) => {
  try {
    const events = await CalendarEvent.find({ user: req.user.sub }).sort({ date: 1, time: 1 });
    res.status(200).json({ success: true, data: events });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to fetch events' });
  }
};

const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, color } = req.body;
    if (!title?.trim() || !date) return res.status(400).json({ success: false, message: 'Title and date are required' });

    const event = await CalendarEvent.create({
      user: req.user.sub,
      title: title.trim(),
      description: description?.trim() || '',
      date,
      time: time || '',
      color: color || '#526fe8',
    });

    res.status(201).json({ success: true, data: event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateEvent = async (req, res) => {
  try {
    const event = await CalendarEvent.findOneAndUpdate(
      { _id: req.params.id, user: req.user.sub },
      { $set: req.body },
      { new: true, runValidators: true },
    );

    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.status(200).json({ success: true, data: event });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to update event' });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const event = await CalendarEvent.findOneAndDelete({ _id: req.params.id, user: req.user.sub });
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.status(200).json({ success: true, message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to delete event' });
  }
};

module.exports = { getEvents, createEvent, updateEvent, deleteEvent };
