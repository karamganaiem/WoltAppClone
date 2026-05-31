const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Import our volatile memory arrays just to test
const memoryStore = require('./data/memoryStore');

// A basic test route
app.get('/api/status', (req, res) => {
    res.status(200).json({ 
        message: 'Node.js MVC Server is running!',
        memoryStatus: 'Volatile store initialized successfully'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});