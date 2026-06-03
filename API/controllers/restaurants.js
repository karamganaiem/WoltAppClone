const Restaurant = require('../models/restaurant');
const Product = require('../models/product');
const crypto = require('crypto');


// Return all restaurants stored in memory
const getAllRestaurants = (req, res) => {
    res.status(200).json(Restaurant.getAll());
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

// Update restaurant details
const updateRestaurant = (req, res) => {
    const restaurantId = req.params.id;
    const { name } = req.body;

    const restaurant = Restaurant.update(
    restaurantId,
    { name }
    );

    if (!restaurant) {
        return res.status(404).json({
            error: 'Restaurant not found'
        });
    }

    res.status(204).send();
};

// Create a new restaurant
const createRestaurant = (req, res) => {
    const { name } = req.body;
    // Validate restaurant name
    if (!name || name.trim() === '') {
    return res.status(400).json({
        error: 'Name is required'
    });
}

    const restaurant = {
        id: crypto.randomUUID(),
        name: name
    };

    Restaurant.create(restaurant);

    res
    .location(`/api/restaurants/${restaurant.id}`)
    .status(201)
    .json(restaurant);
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
    Product.removeByRestaurantId(restaurantId);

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