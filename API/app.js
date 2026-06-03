const express = require('express');
const app = express();
const PORT = 3000;

// 1. Import the TCP service bridge
const tcpService = require('./services/tcpClient');

// Middleware to parse JSON bodies
app.use(express.json());

// Import API routes
const statusRoutes = require('./routes/statusRouter');
const userRoutes = require('./routes/user');
const restaurantsRouter = require('./routes/restaurants');
const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');
const tokenRoutes = require('./routes/token');

// Register API routes (Merged & Deduplicated)
app.use('/api', statusRoutes);
app.use('/api', restaurantsRouter);
app.use('/api', productsRouter);
app.use('/api/users', userRoutes);
app.use('/api/orders', ordersRouter);   // Integrated teammate's new order system
app.use('/api/tokens', tokenRoutes);

// 2. Initialize the TCP connection to the C++ server
tcpService.connectToServer();

// Start the server
app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});