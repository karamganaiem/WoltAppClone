const express = require('express');
const app = express();
const PORT = 3000;
const cors = require('cors');

// 1. Import the TCP service bridge
const tcpService = require('./utils/tcpClient');

// Middleware to parse JSON bodies
app.use(express.json());
app.use(cors());

// Import API routes
const userRoutes = require('./routes/user');
const restaurantsRouter = require('./routes/restaurants');
const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');
const tokenRoutes = require('./routes/token');
const searchRoutes = require('./routes/search');

// Register API routes (Merged & Deduplicated)
app.use('/api/search', searchRoutes);
app.use('/api', restaurantsRouter);
app.use('/api', productsRouter);
app.use('/api/users', userRoutes);
app.use('/api/orders', ordersRouter);
app.use('/api/tokens', tokenRoutes);

// 2. Initialize the TCP connection to the C++ server
tcpService.connectToServer();

// Start the server (with '0.0.0.0' for Docker compatibility)
app.listen(PORT, '0.0.0.0', () => {
    console.log(`[WEB SERVER] Successfully listening on port ${PORT}`);
});