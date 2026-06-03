const Product = require('../models/product');
const Restaurant = require('../models/restaurant');
const crypto = require('crypto');

// Return all products that belong to a specific restaurant
const getRestaurantProducts = (req, res) => {
    const restaurantId = req.params.id;

    const products = Product.findByRestaurantId(restaurantId);

    res.json(products);
};

// Create a new product under a restaurant
const createRestaurantProduct = (req, res) => {
    const restaurantId = req.params.id;
    const { name } = req.body;


    // Verify restaurant exists
    const restaurant = Restaurant.findById(restaurantId);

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

    Product.create(product);

    res
        .location(`/api/restaurants/${restaurantId}/products/${product.id}`)
        .status(201)
        .json(product);
};

// Return a specific product by id
const getRestaurantProductById = (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;

    const product = Product.findById(productId);

    if (!product || product.restaurantId !== restaurantId) {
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

    const product = Product.findById(productId);

    if (!product || product.restaurantId !== restaurantId) {
    return res.status(404).json({
        error: 'Product not found'
    });
}

    const updatedProduct = Product.update(
    productId,
    { name }
);

    res.json(updatedProduct);

};


// Delete a product by id
const deleteRestaurantProduct = (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;

    const product = Product.findById(productId);

    if (!product || product.restaurantId !== restaurantId) {
    return res.status(404).json({
        error: 'Product not found'
    });
}

    Product.remove(productId);

    res.status(204).send();

};

module.exports = {
    getRestaurantProducts,
    createRestaurantProduct,
    getRestaurantProductById,
    updateRestaurantProduct,
    deleteRestaurantProduct
};