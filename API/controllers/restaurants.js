const Restaurant = require('../models/restaurants');
const Product = require('../models/products');
const crypto = require('crypto');
const User = require('../models/user');
const { decodeToken } = require('../utils/jwt');
const { calculateDistance } = require('../utils/distance');

const multer = require('multer');
const path = require('path');
const fs = require('fs');

// HARDCODED CATEGORIES
const ALLOWED_CATEGORIES = ["Burgers", "Sushi", "Pizza", "Asian", "Mexican", "Desserts", "Healthy", "Vegan", "Italian", "Street Food", "Breakfast", "Indian"];

// Configure multer to store files in the 'uploads' folder
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = './uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir); // Create the folder if it doesn't exist
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Use unique timestamp names
    }
});

// Single image upload field matching frontend key 'imageFile'
const upload = multer({ storage: storage }).single('imageFile');

// Return all restaurants stored in memory sorted by distance from user's location
const getAllRestaurants = (req, res) => {
    const authHeader = req.headers.authorization;
    const categoryQuery = req.query.category; 
    const userLat = req.query.userLat; 
    const userLon = req.query.userLon; 

    const applyFilterAndRespond = (restaurantList) => {
        if (categoryQuery) {
            const filtered = restaurantList.filter(r => r.category === categoryQuery);
            return res.status(200).json(filtered);
        }
        return res.status(200).json(restaurantList);
    };

    let restaurants = [...Restaurant.getAll()];
    let targetLat = null;
    let targetLon = null;

    if (userLat && userLon) {
        targetLat = parseFloat(userLat);
        targetLon = parseFloat(userLon);
    } else if (authHeader) {
        const token = authHeader.replace('Bearer ', '');
        const payload = decodeToken(token);
        if (payload) {
            const user = User.findById(payload.id);
            if (user && user.latitude !== null && user.longitude !== null) {
                targetLat = user.latitude;
                targetLon = user.longitude;
            }
        }
    }

    if (targetLat !== null && targetLon !== null) {
        restaurants = restaurants.map(rest => {
            if (rest.latitude !== null && rest.longitude !== null) {
                const distance = calculateDistance(targetLat, targetLon, rest.latitude, rest.longitude);
                return { ...rest, distance: distance };
            }
            return rest;
        });

        restaurants.sort((a, b) => {
            if (a.distance === undefined) return 1;
            if (b.distance === undefined) return -1;
            return a.distance - b.distance;
        });
    }

    applyFilterAndRespond(restaurants);
};

// Get restaurant by id
const getRestaurantById = (req, res) => {
    const restaurantId = req.params.id;
    const restaurant = Restaurant.findById(restaurantId);

    if (!restaurant) {
        return res.status(404).json({
            error: 'Restaurant not found'
        });
    }

    res.status(200).json(restaurant);
};

// Update restaurant details (PATCH)
const updateRestaurant = (req, res) => {
    const restaurantId = req.params.id;

    upload(req, res, (err) => {
        if (err) {
            console.error("Multer error updating restaurant:", err.message);
            return res.status(400).json({ error: "Failed to upload image file." });
        }

        const { name, description, category } = req.body;

        // Build update object dynamically
        const updateData = {};
        if (name !== undefined) updateData.name = name;
        if (description !== undefined) updateData.description = description;
        
        // Check if a new file stream was provided from the client's laptop
        if (req.file) {
            updateData.imageUrl = req.file.path; // e.g., "uploads/1718915000000.png"
        }

        if (category !== undefined) {
            if (!ALLOWED_CATEGORIES.includes(category)) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(400).json({
                    error: `Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}`
                });
            }
            updateData.category = category;
        }

        const restaurant = Restaurant.update(restaurantId, updateData);

        if (!restaurant) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            return res.status(404).json({
                error: 'Restaurant not found'
            });
        }

        res.status(204).send();
    });
};

// Create a new restaurant (POST)
const createRestaurant = (req, res) => {
    upload(req, res, (err) => {
        if (err) {
            console.error("Multer error creating restaurant:", err.message);
            return res.status(400).json({ error: "Failed to upload image file." });
        }

        const { name, description, latitude, longitude, category } = req.body;
        
        // Validate restaurant name
        if (!name || name.trim() === '') {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            return res.status(400).json({
                error: 'Name is required'
            });
        }

        // STRICT ENUM VALIDATION
        if (!category || !ALLOWED_CATEGORIES.includes(category)) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            return res.status(400).json({
                error: `Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}`
            });
        }

        // Grab the file path if uploaded, or fallback to an empty string
        const imageUrl = req.file ? req.file.path : '';

        const restaurant = {
            id: crypto.randomUUID(),
            name: name,
            description: description,
            latitude: latitude ? Number(latitude) : null,
            longitude: longitude ? Number(longitude) : null,
            imageUrl: imageUrl, 
            category: category
        };

        Restaurant.create(restaurant);

        res
            .location(`/api/restaurants/${restaurant.id}`)
            .status(201)
            .end();
    });
};

// Delete restaurant by id
const deleteRestaurant = (req, res) => {
    const restaurantId = req.params.id;
    
    // Find the record first to clean up its local file asset from disk
    const restaurant = Restaurant.findById(restaurantId);
    if (restaurant && restaurant.imageUrl && fs.existsSync(restaurant.imageUrl)) {
        try {
            fs.unlinkSync(restaurant.imageUrl);
        } catch (fileErr) {
            console.error("Failed to delete restaurant image asset:", fileErr.message);
        }
    }

    const deleted = Restaurant.remove(restaurantId);

    if (!deleted) {
        return res.status(404).json({
            error: 'Restaurant not found'
        });
    }

    if (Product && typeof Product.removeByRestaurantId === 'function') {
        Product.removeByRestaurantId(restaurantId);
    }

    res.status(204).send();
};

module.exports = {
    getAllRestaurants,
    createRestaurant,
    getRestaurantById,
    updateRestaurant,
    deleteRestaurant
};