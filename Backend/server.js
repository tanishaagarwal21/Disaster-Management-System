const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 5000;

// Middleware
app.use(bodyParser.json());
app.use(express.json());
app.use(cors());

// Database connection
require('./db/connect');

// Import routes
const { HomeRoute, AuthRouter, CommunityRouter, AnnouncementsRouter } = require('./routes');

// Use routes
app.use('/home', HomeRoute);
app.use('/auth', AuthRouter);
app.use('/community', CommunityRouter);
app.use('/announcements', AnnouncementsRouter);

// Basic health check endpoint
app.get('/', (req, res) => {
    res.json({ 
        message: 'Disaster Management System API is running',
        version: '1.0.0',
        endpoints: {
            home: '/home',
            auth: '/auth',
            community: '/community',
            announcements: '/announcements'
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        error: 'Something went wrong!',
        message: err.message 
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Endpoint not found',
        message: `Cannot ${req.method} ${req.path}`
    });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`API documentation available at http://localhost:${port}`);
});

