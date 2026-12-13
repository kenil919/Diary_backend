const exprees = require('express');
const router = express.Router();

const{
    createNote,
    getNotesList,
    getNoteById,
    updateNote,
    deleteNote
} = require('../controllers/notesController')

const protect = require('../middleware/authMiddleware');

router.post('/create', protect, createNote);
router.get('/list', protect, getNotesList);
router.get('/findById/:id', protect, getNoteById);
router.put('/update/:id', protect, updateNote);
router.delete('/delete/:id', protect, deleteNote);

module.exports = router;