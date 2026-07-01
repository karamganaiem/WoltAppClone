const Restaurant = require('../models/restaurants');
const Product = require('../models/products');
const User = require('../models/user');
const { decodeToken } = require('../utils/jwt');
const { calculateDistance } = require('../utils/distance');

const multer = require('multer');
const path = require('path');
const fs = require('fs');

const ALLOWED_CATEGORIES = ["Burgers", "Sushi", "Pizza", "Asian", "Mexican", "Desserts", "Healthy", "Vegan", "Italian", "Street Food", "Breakfast", "Indian"];

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = './uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage }).single('imageFile');


const getUserIdFromRequest = (req) => {
    const headerId = req.headers['x-user-id'];
    if (headerId && headerId !== 'null' && headerId !== 'undefined') {
        return headerId;
    }

    const authHeader = req.headers.authorization;
    if (!authHeader) return null;
    const token = authHeader.replace('Bearer ', '');
    if (!token || token === 'null' || token === 'undefined') return null;
    const payload = decodeToken(token);
    return payload ? (payload.id || payload._id || null) : null;
};

// Return all restaurants sorted by distance from user's location
const getAllRestaurants = async (req, res) => {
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

    try {
        // Read out documents cleanly from Mongo using lean mapping conversions
        const rawRestaurants = await Restaurant.getAll();
        let restaurants = rawRestaurants.map(doc => doc.toObject ? doc.toObject({ virtuals: true }) : doc);
        
        let targetLat = null;
        let targetLon = null;

        if (userLat && userLon) {
            targetLat = parseFloat(userLat);
            targetLon = parseFloat(userLon);
        } else if (authHeader) {
            const token = authHeader.replace('Bearer ', '');
            const payload = decodeToken(token);
            if (payload) {
                // Notice the async/await added for User lookup if it maps to database later
                const user = typeof User.findById === 'function' ? await User.findById(payload.id) : User.findById(payload.id);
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
    } catch (err) {
        res.status(500).json({ error: "Failed to gather database cluster restaurant arrays." });
    }
};

// Get restaurant by id
const getRestaurantById = async (req, res) => {
    const restaurantId = req.params.id;
    try {
        const restaurant = await Restaurant.findById(restaurantId);

        if (!restaurant) {
            return res.status(404).json({ error: 'Restaurant not found' });
        }

        res.status(200).json(restaurant);
    } catch (err) {
        res.status(500).json({ error: "Error looking up targeted restaurant entity document." });
    }
};

// Update restaurant details (PATCH)
const updateRestaurant = (req, res) => {
    const restaurantId = req.params.id;

    upload(req, res, async (err) => {
        if (err) {
            console.error("Multer error updating restaurant:", err.message);
            return res.status(400).json({ error: "Failed to upload image file." });
        }

        const { name, description, category, latitude, longitude } = req.body;

        const updateData = {};
        if (name !== undefined) updateData.name = name;
        if (description !== undefined) updateData.description = description;

        if (latitude !== undefined) {
            updateData.latitude = latitude === '' ? null : Number(latitude);
        }
        if (longitude !== undefined) {
            updateData.longitude = longitude === '' ? null : Number(longitude);
        }

        if (req.file) {
            updateData.imageUrl = req.file.path;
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

        try {
            const existing = await Restaurant.findById(restaurantId);
            if (!existing) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(404).json({ error: 'Restaurant not found' });
            }

            // Only the owner who created the restaurant may edit it
            const requesterId = getUserIdFromRequest(req);
            if (existing.ownerId && existing.ownerId !== requesterId) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(403).json({ error: 'You can only edit your own restaurant.' });
            }

            const updatedRestaurant = await Restaurant.update(restaurantId, updateData);

            if (!updatedRestaurant) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(404).json({ error: 'Restaurant not found' });
            }

            res.status(204).send();
        } catch (dbErr) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            res.status(500).json({ error: "Failed to write updates securely to Mongo." });
        }
    });
};

// Create a new restaurant (POST)
const createRestaurant = (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            console.error("Multer error creating restaurant:", err.message);
            return res.status(400).json({ error: "Failed to upload image file." });
        }

        const { name, description, latitude, longitude, category } = req.body;
        
        if (!name || name.trim() === '') {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            return res.status(400).json({ error: 'Name is required' });
        }

        if (!category || !ALLOWED_CATEGORIES.includes(category)) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            return res.status(400).json({
                error: `Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}`
            });
        }

        const ownerId = getUserIdFromRequest(req);

        // An owner may only have ONE restaurant. Block creating a second one.
        if (ownerId) {
            const existing = await Restaurant.findByOwnerId(ownerId);
            if (existing) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(400).json({
                    error: 'You already own a restaurant. Edit it instead of creating a new one.',
                    alreadyOwns: true,
                    id: existing._id
                });
            }
        }

        const imageUrl = req.file ? req.file.path : '';

        const restaurantData = {
            name: name,
            description: description || '',
            latitude: latitude ? Number(latitude) : null,
            longitude: longitude ? Number(longitude) : null,
            imageUrl: imageUrl, 
            category: category,
            ownerId: ownerId
        };

        try {
            const savedRestaurant = await Restaurant.create(restaurantData);


            res.status(201).json(savedRestaurant);

        } catch (dbErr) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            res.status(500).json({ error: "Could not save restaurant to database." });
        }
    });
}

// Delete restaurant by id
const deleteRestaurant = async (req, res) => {
    const restaurantId = req.params.id;
    
    try {
        const restaurant = await Restaurant.findById(restaurantId);

        if (!restaurant) {
            return res.status(404).json({ error: 'Restaurant not found' });
        }

        // Only the owner who created the restaurant may delete it
        const requesterId = getUserIdFromRequest(req);
        if (restaurant.ownerId && restaurant.ownerId !== requesterId) {
            return res.status(403).json({ error: 'You can only delete your own restaurant.' });
        }

        if (restaurant && restaurant.imageUrl && fs.existsSync(restaurant.imageUrl)) {
            try {
                fs.unlinkSync(restaurant.imageUrl);
            } catch (fileErr) {
                console.error("Failed to delete restaurant image asset:", fileErr.message);
            }
        }

        const deleted = await Restaurant.remove(restaurantId);

        if (!deleted) {
            return res.status(404).json({ error: 'Restaurant not found' });
        }

        if (Product && typeof Product.removeByRestaurantId === 'function') {
            await Product.removeByRestaurantId(restaurantId);
        }

        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: "Failed to successfully complete cascade deletion operations." });
    }
};

module.exports = {
    getAllRestaurants,
    createRestaurant,
    getRestaurantById,
    updateRestaurant,
    deleteRestaurant
};