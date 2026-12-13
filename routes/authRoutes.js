const express = require('express')
const rateLimit = require('express-rate-limit');
const router = express.Router();

const {
    register,
    login,
    logout,
    getCurrentUser,
} = require('../controllers/authController');

const authmiddileware = require('../middleware/authMiddleware');

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again after 15 minutes'
    }
});

//public routes
router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);

//protected routes
router.get('/current-user', authmiddileware, getCurrentUser);
router.post('/logout', authmiddileware, logout);

module.exports = router;
