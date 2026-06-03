const express = require('express');
const app = express();
const PORT = 3000;

// 1. Import the TCP service bridge
const tcpService = require('./services/tcpClient');

// Middleware to parse JSON bodies
app.use(express.json());

// Import API routes
const userRoutes = require('./routes/user');
const restaurantsRouter = require('./routes/restaurants');
const productsRouter = require('./routes/products');
const tokenRoutes = require('./routes/token');

// Register API routes (FIXED VARIABLE NAMES HERE)
app.use('/api', restaurantsRouter);   // Changed from restaurants
app.use('/api/users', userRoutes);    // Any request to /api/users/* goes here
app.use('/api', productsRouter);      // Changed from products
app.use('/api/tokens', tokenRoutes);  // Changed from token


// 2. Initialize the TCP connection to the C++ server
tcpService.connectToServer();

// Start the server
app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});