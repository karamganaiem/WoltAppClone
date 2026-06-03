const memoryStore = require('../data/memoryStore');
const crypto = require('crypto');


// Return all restaurants stored in memory
const getAllRestaurants = (req, res) => {
    res.status(200).json(memoryStore.restaurants);
};

// Get restaurant by id
const getRestaurantById = (req, res) => {
    const restaurantId = req.params.id;

    const restaurant = memoryStore.restaurants.find(
        restaurant => restaurant.id === restaurantId
    );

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

    const restaurant = memoryStore.restaurants.find(
        restaurant => restaurant.id === restaurantId
    );

    if (!restaurant) {
        return res.status(404).json({
            error: 'Restaurant not found'
        });
    }

    restaurant.name = name;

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

    memoryStore.restaurants.push(restaurant);

    res
    .location(`/api/restaurants/${restaurant.id}`)
    .status(201)
    .json(restaurant);
};

// Delete restaurant by id
const deleteRestaurant = (req, res) => {
    const restaurantId = req.params.id;

    const restaurantIndex = memoryStore.restaurants.findIndex(
        restaurant => restaurant.id === restaurantId
    );

    if (restaurantIndex === -1) {
        return res.status(404).json({
            error: 'Restaurant not found'
        });
    }

    memoryStore.restaurants.splice(restaurantIndex, 1);
    // Remove all products that belong to the deleted restaurant
    memoryStore.products = memoryStore.products.filter(
    product => product.restaurantId !== restaurantId
);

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