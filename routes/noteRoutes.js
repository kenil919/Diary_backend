const express = require('express');
const router = express.Router();
const protect = require('../middleware/diaryMiddleware');
const {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} = require('../controllers/noteController');

router.get('/list', protect, getNotes);
router.get('/findById/:id', protect, getNoteById);
router.post('/create', protect, createNote);
router.put('/update/:id', protect, updateNote);
router.delete('/delete/:id', protect, deleteNote);

module.exports = router;
