const Restaurant = require('../models/restaurants');
const Product = require('../models/products');
const crypto = require('crypto');
const User = require('../models/user');
const { decodeToken } = require('../utils/jwt');
const { calculateDistance } = require('../utils/distance');

// HARDCODED CATEGORIES
const ALLOWED_CATEGORIES = ["Burgers", "Sushi", "Pizza", "Asian", "Mexican", "Desserts", "Healthy", "Vegan", "Italian", "Street Food", "Breakfast", "Indian"];

// Return all restaurants stored in memory sorted by distance from user's location
const getAllRestaurants = (req, res) => {
    const authHeader = req.headers.authorization;
    const categoryQuery = req.query.category; // EXTRACT QUERY PARAMETER
    const userLat = req.query.userLat; // EXTRACT FRONTEND COORDINATES
    const userLon = req.query.userLon; 

    // Helper function to apply category filter before returning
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

    // Determine location source: Frontend Geolocation takes priority over Database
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

    // Process array if valid coordinates exist
    if (targetLat !== null && targetLon !== null) {
        restaurants = restaurants.map(rest => {
            if (rest.latitude !== null && rest.longitude !== null) {
                const distance = calculateDistance(targetLat, targetLon, rest.latitude, rest.longitude);
                // Append distance directly to object payload
                return { ...rest, distance: distance };
            }
            return rest;
        });

        // Execute primary sort operation on backend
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
    
    // EXTRACT BOTH FIELDS + NEW FIELDS
    const { name, description, imageUrl, category } = req.body;

    // Build update object dynamically (only update what was sent)
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
    
    // STRICT ENUM VALIDATION
    if (category !== undefined) {
        if (!ALLOWED_CATEGORIES.includes(category)) {
            return res.status(400).json({
                error: `Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}`
            });
        }
        updateData.category = category;
    }

    const restaurant = Restaurant.update(
        restaurantId,
        updateData
    );

    if (!restaurant) {
        return res.status(404).json({
            error: 'Restaurant not found'
        });
    }

    // According to the assignment PDF, PATCH returns 204 No Content
    res.status(204).send();
};

// Create a new restaurant (POST)
const createRestaurant = (req, res) => {
    // EXTRACT BOTH FIELDS + NEW FIELDS
    const { name, description, latitude, longitude, imageUrl, category } = req.body;
    
    // Validate restaurant name
    if (!name || name.trim() === '') {
        return res.status(400).json({
            error: 'Name is required'
        });
    }

    // STRICT ENUM VALIDATION
    if (!category || !ALLOWED_CATEGORIES.includes(category)) {
        return res.status(400).json({
            error: `Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}`
        });
    }

    // INCLUDE DESCRIPTION IN THE SAVED OBJECT
    const restaurant = {
        id: crypto.randomUUID(),
        name: name,
        description: description,
        latitude: latitude ? Number(latitude) : null,
        longitude: longitude ? Number(longitude) : null,
        imageUrl: imageUrl || '',
        category: category
    };

    Restaurant.create(restaurant);

    // According to the assignment PDF, POST returns 201 with a Location header and empty body
    res
        .location(`/api/restaurants/${restaurant.id}`)
        .status(201)
        .end();
};

// Delete restaurant by id
const deleteRestaurant = (req, res) => {
    const restaurantId = req.params.id;
    const deleted = Restaurant.remove(restaurantId);

    if (!deleted) {
        return res.status(404).json({
            error: 'Restaurant not found'
        });
    }

    // Remove all products that belong to the deleted restaurant
    // (This is a great feature you added to prevent orphaned data!)
    if (Product && typeof Product.removeByRestaurantId === 'function') {
        Product.removeByRestaurantId(restaurantId);
    }

    res.status(204).send();
};

// Export controller functions
module.exports = {
    getAllRestaurants,
    createRestaurant,
    getRestaurantById,
    updateRestaurant,
    deleteRestaurant
};