const mongoose = require('mongoose');

const calendarEventSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    date: { type: Date, required: true },
    time: { type: String, default: '' },
    color: { type: String, default: '#526fe8' },
  },
  { timestamps: true },
);

module.exports = mongoose.model('CalendarEvent', calendarEventSchema);
