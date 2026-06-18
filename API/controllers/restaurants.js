const Restaurant = require('../models/restaurants');
const Product = require('../models/products');
const crypto = require('crypto');
const User = require('../models/user');
const { decodeToken } = require('../utils/jwt');
const { calculateDistance } = require('../utils/distance');


// Return all restaurants stored in memory sorted by distance from user's location
const getAllRestaurants = (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(200).json(Restaurant.getAll());
    }

    const token = authHeader.replace('Bearer ', '');
    const payload = decodeToken(token);

    if (!payload) {
        return res.status(200).json(Restaurant.getAll());
    }

    const user = User.findById(payload.id);

    if (!user || user.latitude === null || user.longitude === null) {
        return res.status(200).json(Restaurant.getAll());
    }

    const restaurants = [...Restaurant.getAll()];

    restaurants.sort((a, b) => {
        const distanceA = calculateDistance(
            user.latitude,
            user.longitude,
            a.latitude,
            a.longitude
        );

        const distanceB = calculateDistance(
            user.latitude,
            user.longitude,
            b.latitude,
            b.longitude
        );

        return distanceA - distanceB;
    });

    res.status(200).json(restaurants);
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
    
    // EXTRACT BOTH FIELDS
    const { name, description } = req.body;

    // Build update object dynamically (only update what was sent)
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;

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
    // EXTRACT BOTH FIELDS
    const { name, description, latitude, longitude } = req.body;
    
    // Validate restaurant name
    if (!name || name.trim() === '') {
        return res.status(400).json({
            error: 'Name is required'
        });
    }

    // INCLUDE DESCRIPTION IN THE SAVED OBJECT
    const restaurant = {
        id: crypto.randomUUID(),
        name: name,
        description: description,
        latitude: latitude ? Number(latitude) : null,
        longitude: longitude ? Number(longitude) : null 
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