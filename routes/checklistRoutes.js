const express = require('express');
const router = express.Router();
const protect = require('../middleware/diaryMiddleware');
const {
  getChecklists,
  createChecklist,
  updateChecklist,
  toggleChecklist,
  deleteChecklist,
} = require('../controllers/checklistController');

router.get('/list', protect, getChecklists);
router.post('/create', protect, createChecklist);
router.put('/update/:id', protect, updateChecklist);
router.patch('/toggle/:id', protect, toggleChecklist);
router.delete('/delete/:id', protect, deleteChecklist);

module.exports = router;
