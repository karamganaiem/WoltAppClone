const express = require('express');
const cors = require('cors');
const app = express();
const path = require('path');
const PORT = 3000;

// --- DATABASE SEEDING CONFIGURATION ---
const seedData = require('./seedData');
const RestaurantModel = require('./models/restaurants'); 
const ProductModel = require('./models/products');
const UserModel = require('./models/user'); 
const initialData = seedData();

initialData.restaurants.forEach(r => RestaurantModel.restaurants.push(r));
initialData.products.forEach(p => ProductModel.products.push(p));

if (UserModel.users) {
    initialData.users.forEach(u => UserModel.users.push(u));
}

console.log(`[SYSTEM] Database seeded: ${initialData.restaurants.length} Restaurants, ${initialData.products.length} Products, ${initialData.users.length} Admin User.`);

// 1. Import the TCP service bridge
const tcpService = require('./utils/tcpClient');

// 2. Middleware
app.use(cors());
app.use(express.json());

// EXPOSE THE PUBLIC FOLDER FOR SEED IMAGES
app.use(express.static(path.join(__dirname, 'public')));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ADD THIS LAYER TO EXPOSE USER PICTURES
app.use('/userimg', express.static(path.join(__dirname, 'userimg')));

// 3. Import API routes
const userRoutes = require('./routes/user');
const restaurantsRouter = require('./routes/restaurants');
const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');
const tokenRoutes = require('./routes/token');
const searchRoutes = require('./routes/search');

// 4. Register API routes
app.use('/api/search', searchRoutes);
app.use('/api', restaurantsRouter);
app.use('/api', productsRouter); // <--- This handles /api/products now
app.use('/api/users', userRoutes);
app.use('/api/orders', ordersRouter);
app.use('/api/tokens', tokenRoutes);

// 5. Initialize the TCP connection to the C++ server
tcpService.connectToServer();

// 6. Start the server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`[WEB SERVER] Successfully listening on port ${PORT}`);
});