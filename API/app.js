const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Import your routes (We will create this file next)
const statusRoutes = require('./routes/statusRouter');
// Mount the routes to the main pipeline
app.use('/api', statusRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});