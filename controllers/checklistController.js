const Checklist = require('../models/Checklist');

const getChecklists = async (req, res) => {
  try {
    const tasks = await Checklist.find({ user: req.user.sub }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to fetch checklist' });
  }
};

const createChecklist = async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({ success: false, message: 'Task title is required' });
    }

    const task = await Checklist.create({
      user: req.user.sub,
      title: title.trim(),
      description: description?.trim() || '',
      priority: priority || 'Medium',
      dueDate: dueDate || null,
      completed: false,
    });

    res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateChecklist = async (req, res) => {
  try {
    const { title, description, priority, dueDate, completed } = req.body;

    if (title !== undefined && !title.trim()) {
      return res.status(400).json({ success: false, message: 'Task title is required' });
    }

    const updates = {};
    if (title !== undefined) updates.title = title.trim();
    if (description !== undefined) updates.description = description.trim();
    if (priority !== undefined) updates.priority = priority;
    if (dueDate !== undefined) updates.dueDate = dueDate || null;
    if (completed !== undefined) updates.completed = Boolean(completed);

    const task = await Checklist.findOneAndUpdate(
      { _id: req.params.id, user: req.user.sub },
      { $set: updates },
      { new: true, runValidators: true },
    );

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({ success: true, message: 'Task updated successfully', data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to update task' });
  }
};

const toggleChecklist = async (req, res) => {
  try {
    const task = await Checklist.findOne({ _id: req.params.id, user: req.user.sub });

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    task.completed = !task.completed;
    await task.save();

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to update task' });
  }
};

const deleteChecklist = async (req, res) => {
  try {
    const task = await Checklist.findOneAndDelete({ _id: req.params.id, user: req.user.sub });

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to delete task' });
  }
};

module.exports = {
  getChecklists,
  createChecklist,
  updateChecklist,
  toggleChecklist,
  deleteChecklist,
};
