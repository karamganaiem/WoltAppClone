const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Import API routes
const statusRoutes = require('./routes/statusRouter');
const restaurantsRouter = require('./routes/restaurantsRouter');
const userRoutes = require('./routes/user');

// Register API routes
app.use('/api', statusRoutes);
app.use('/api', restaurantsRouter);
app.use('/api/users', userRoutes);   // Any request to /api/users/* goes here

// Start the server
app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});