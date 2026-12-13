const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const app = express();

app.use(cors({
    origin: 'http://localhost:4200',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(helmet({
    crossOriginResourcePolicy: {
        policy: 'cross-origin'
    }
}));

app.use(express.json({ limit: '2mb'}));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const diaryRoutes = require('./routes/diaryRoutes');
app.use('/api/diary', diaryRoutes);

const noteRoutes = require('./routes/noteRoutes');
app.use('/api/notes', noteRoutes);

const checklistRoutes = require('./routes/checklistRoutes');
app.use('/api/checklists', checklistRoutes);

const listRoutes = require('./routes/listRoutes');
app.use('/api/lists', listRoutes);

const calendarRoutes = require('./routes/calendarRoutes');
app.use('/api/calendar', calendarRoutes);

//check API status
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true, 
        message: 'API is running smoothly!',
        timestamp: new Date()
    });
});


module.exports = app;