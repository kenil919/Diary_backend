const mongoose = require('mongoose');

const listItemSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true },
  completed: { type: Boolean, default: false },
});

const personalListSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    color: { type: String, default: '#526fe8' },
    items: { type: [listItemSchema], default: [] },
  },
  { timestamps: true },
);

module.exports = mongoose.model('PersonalList', personalListSchema);
