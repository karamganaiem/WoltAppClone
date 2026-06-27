const express = require('express');
const cors = require('cors');
const app = express();
const path = require('path');
const PORT = 3000;
const connectDB = require('./config/db');

// --- DATABASE SEEDING CONFIGURATION ---
const seedData = require('./seedData');
const RestaurantModel = require('./models/restaurants'); 
const ProductModel = require('./models/products'); 
const initialData = seedData();

const seedDatabase = async () => {
    try {
        console.log("[SYSTEM] Beginning database seeding process...");

        // 1. Clear out old data to prevent duplicate keys on unique fields
        await RestaurantModel.deleteMany({});
        await ProductModel.deleteMany({});
        // If you are seeding users too: await UserModel.deleteMany({});
        
        // 2. Properly save your arrays of objects straight into MongoDB
        await RestaurantModel.insertMany(initialData.restaurants);
        await ProductModel.insertMany(initialData.products);
        // If you are seeding users too: await UserModel.insertMany(initialData.users);
    } catch (err) {
        console.error('[SYSTEM] Error during database seeding:', err.message);
    }
};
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

// 6. Initialize MongoDB connection
connectDB();

// 7. Start the server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`[WEB SERVER] Successfully listening on port ${PORT}`);
});