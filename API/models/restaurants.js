const restaurants = [];

// Return all restaurants
const getAll = () => {
    return restaurants;
};

// Find restaurant by id
const findById = (id) => {
    return restaurants.find(
        restaurant => restaurant.id === id
    ) || null;
};

// Create and store a new restaurant
const create = (restaurant) => {
    restaurants.push(restaurant);
    return restaurant;
};

// Update restaurant details
const update = (id, data) => {
    const restaurant = findById(id);

    if (!restaurant) {
        return null;
    }

    Object.assign(restaurant, data);

    return restaurant;
};

// Delete restaurant
const remove = (id) => {
    const index = restaurants.findIndex(
        restaurant => restaurant.id === id
    );

    if (index === -1) {
        return false;
    }

    restaurants.splice(index, 1);

    return true;
};

module.exports = {
    restaurants, // CRITICAL: Exported so app.js can inject the seed data
    getAll,
    findById,
    create,
    update,
    remove
};