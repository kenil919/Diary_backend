const PersonalList = require('../models/PersonalList');

const getLists = async (req, res) => {
  try {
    const lists = await PersonalList.find({ user: req.user.sub }).sort({ updatedAt: -1 });
    res.status(200).json({ success: true, data: lists });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to fetch lists' });
  }
};

const createList = async (req, res) => {
  try {
    const { title, color, items } = req.body;
    if (!title?.trim()) return res.status(400).json({ success: false, message: 'List title is required' });

    const list = await PersonalList.create({
      user: req.user.sub,
      title: title.trim(),
      color: color || '#526fe8',
      items: Array.isArray(items) ? items : [],
    });

    res.status(201).json({ success: true, data: list });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateList = async (req, res) => {
  try {
    const { title, color, items } = req.body;
    if (title !== undefined && !title.trim()) {
      return res.status(400).json({ success: false, message: 'List title is required' });
    }

    const list = await PersonalList.findOneAndUpdate(
      { _id: req.params.id, user: req.user.sub },
      { $set: { ...(title !== undefined && { title: title.trim() }), ...(color !== undefined && { color }), ...(items !== undefined && { items }) } },
      { new: true, runValidators: true },
    );

    if (!list) return res.status(404).json({ success: false, message: 'List not found' });
    res.status(200).json({ success: true, data: list });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to update list' });
  }
};

const deleteList = async (req, res) => {
  try {
    const list = await PersonalList.findOneAndDelete({ _id: req.params.id, user: req.user.sub });
    if (!list) return res.status(404).json({ success: false, message: 'List not found' });
    res.status(200).json({ success: true, message: 'List deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to delete list' });
  }
};

module.exports = { getLists, createList, updateList, deleteList };
