const express = require('express');
const router = express.Router();
const protect = require('../middleware/diaryMiddleware');
const { getLists, createList, updateList, deleteList } = require('../controllers/listController');

router.get('/list', protect, getLists);
router.post('/create', protect, createList);
router.put('/update/:id', protect, updateList);
router.delete('/delete/:id', protect, deleteList);

module.exports = router;
