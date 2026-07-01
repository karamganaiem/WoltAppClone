const express = require('express');
const cors = require('cors');
const app = express();
const path = require('path');
const PORT = 3000;
const connectDB = require('./config/db');

// --- DATABASE SEEDING CONFIGURATION ---
const seedData = require('./seedData');
const { RestaurantModel } = require('./models/restaurants');
const { ProductModel } = require('./models/products');
const initialData = seedData();

const seedDatabase = async () => {
    try {
        console.log("[SYSTEM] Beginning database seeding process...");
        try {
            await RestaurantModel.syncIndexes();
            await ProductModel.syncIndexes();
            console.log("[SYSTEM] Indexes synced with current schema.");
        } catch (idxErr) {
            console.warn("[SYSTEM] Index sync warning:", idxErr.message);
        }

        // Clear out old data to prevent duplicate keys on unique fields
        await RestaurantModel.deleteMany({});
        await ProductModel.deleteMany({});
        
        // Properly save arrays of objects straight into MongoDB
        const savedRestaurants = await RestaurantModel.insertMany(
            initialData.restaurants
        );

        const restaurantIdMap = {};

        savedRestaurants.forEach((restaurant, index) => {
            restaurantIdMap[initialData.restaurants[index].id] =
                restaurant._id.toString();
        });

        const updatedProducts = initialData.products.map((product) => ({
            ...product,
            restaurantId: restaurantIdMap[product.restaurantId]
        }));

        await ProductModel.insertMany(updatedProducts);
        console.log(`[SYSTEM] Database successfully seeded with: ${initialData.restaurants.length} Restaurants, ${initialData.products.length} Products.`);
    } catch (err) {
        console.error('[SYSTEM] Error during database seeding:', err.message);
    }
};

// 1. Import the TCP service bridge (COMMENTED OUT)
// const tcpService = require('./utils/tcpClient');

// 2. Middleware
app.use(cors());
app.use(express.json());

// Expose the public folders for assets
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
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
app.use('/api', productsRouter); 
app.use('/api/users', userRoutes);
app.use('/api/orders', ordersRouter);
app.use('/api/tokens', tokenRoutes);


// 6. Initialize MongoDB connection and seed database on success
connectDB().then(() => {
    seedDatabase();
});

// 7. Start the server (Binding to '0.0.0.0' allows incoming connections from emulators/phones)
app.listen(PORT, '0.0.0.0', () => {
    console.log(`[WEB SERVER] Successfully listening on port ${PORT}`);
});