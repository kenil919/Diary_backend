const Note = require('../models/Note');

const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.sub }).sort({ updatedAt: -1 });
    res.status(200).json({ success: true, data: notes });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to fetch notes' });
  }
};

const getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user.sub });

    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    res.status(200).json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to fetch note' });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, content, category } = req.body;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Title and content are required',
      });
    }

    const note = await Note.create({
      user: req.user.sub,
      title: title.trim(),
      content: content.trim(),
      category,
    });

    res.status(201).json({ success: true, message: 'Note created successfully', data: note });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateNote = async (req, res) => {
  try {
    const { title, content, category } = req.body;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Title and content are required',
      });
    }

    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user.sub },
      { $set: { title: title.trim(), content: content.trim(), category } },
      { new: true, runValidators: true },
    );

    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    res.status(200).json({ success: true, message: 'Note updated successfully', data: note });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to update note' });
  }
};

const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user.sub });

    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    res.status(200).json({ success: true, message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to delete note' });
  }
};

module.exports = { getNotes, getNoteById, createNote, updateNote, deleteNote };
