const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Import API routes
const statusRoutes = require('./routes/statusRouter');
const restaurantsRouter = require('./routes/restaurantsRouter');

// Register API routes
app.use('/api', statusRoutes);
app.use('/api', restaurantsRouter);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});