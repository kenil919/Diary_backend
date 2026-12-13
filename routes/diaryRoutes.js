const express = require('express');
const router = express.Router();

const {
    createDiaryEntry,
    getDiaryList,
    getDiaryEntryById,
    updateDiaryEntry,
    deleteDiary
} = require('../controllers/diaryEntryController')


const protect = require('../middleware/diaryMiddleware');

router.post('/create', protect, createDiaryEntry);
router.get('/list', protect, getDiaryList);
router.get('/findById/:id', protect, getDiaryEntryById);
router.put('/update/:id', protect, updateDiaryEntry);
router.delete('/delete/:id', protect, deleteDiary);
module.exports = router;
