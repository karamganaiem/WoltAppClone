const memoryStore = require('../data/memoryStore');
const crypto = require('crypto');

// Return all products that belong to a specific restaurant
const getRestaurantProducts = (req, res) => {
    const restaurantId = req.params.id;

    const products = memoryStore.products.filter(
        product => product.restaurantId === restaurantId
    );

    res.json(products);
};

// Create a new product under a restaurant
const createRestaurantProduct = (req, res) => {
    const restaurantId = req.params.id;
    const { name } = req.body;


    // Verify restaurant exists
    const restaurant = memoryStore.restaurants.find(
    restaurant => restaurant.id === restaurantId
);

if (!restaurant) {
    return res.status(404).json({
        error: 'Restaurant not found'
    });
}

    // Validate product name
    if (!name || name.trim() === '') {
        return res.status(400).json({
            error: 'Name is required'
        });
    }

    const product = {
        id: crypto.randomUUID(),
        restaurantId: restaurantId,
        name: name
    };

    memoryStore.products.push(product);

    res
        .location(`/api/restaurants/${restaurantId}/products/${product.id}`)
        .status(201)
        .json(product);
};

// Return a specific product by id
const getRestaurantProductById = (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;

    const product = memoryStore.products.find(
        product =>
            product.restaurantId === restaurantId &&
            product.id === productId
    );

    if (!product) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    res.json(product);
};

// Update product details
const updateRestaurantProduct = (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;
    const { name } = req.body;

    const product = memoryStore.products.find(
        product =>
            product.restaurantId === restaurantId &&
            product.id === productId
    );

    if (!product) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    product.name = name;

    res.json(product);
};

// Delete a product by id
const deleteRestaurantProduct = (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;

    const productIndex = memoryStore.products.findIndex(
        product =>
            product.restaurantId === restaurantId &&
            product.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    memoryStore.products.splice(productIndex, 1);

    res.status(204).send();
};

module.exports = {
    getRestaurantProducts,
    createRestaurantProduct,
    getRestaurantProductById,
    updateRestaurantProduct,
    deleteRestaurantProduct
};