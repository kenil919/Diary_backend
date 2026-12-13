const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const app = express();

const authRoutes = require('./routes/authRoutes');
const calendarRoutes = require('./routes/calendarRoutes');
const checklistRoutes = require('./routes/checklistRoutes');
const diaryRoutes = require('./routes/diaryRoutes');
const listRoutes = require('./routes/listRoutes');
const noteRoutes = require('./routes/noteRoutes');


const allowedOrigins = [
    'http://localhost:4200',
    'https://diary-fronend.kenilpatel204.workers.dev'
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error('Not allowed by CORS: ' + origin));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(helmet({
    crossOriginResourcePolicy: {
        policy: 'cross-origin'
    }
}));

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/calendar', calendarRoutes);
app.use('/api/checklists', checklistRoutes);
app.use('/api/diary', diaryRoutes);
app.use('/api/lists', listRoutes);
app.use('/api/notes', noteRoutes);

module.exports = app;