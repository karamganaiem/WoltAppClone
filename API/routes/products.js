const express = require('express');
const router = express.Router();

const productsController = require('../controllers/products');

// Get ALL products (Required for search functionality)
router.get(
    '/products',
    productsController.getAllProducts
);

// Get all products of a restaurant
router.get(
    '/restaurants/:id/products',
    productsController.getRestaurantProducts
);

// Create product under restaurant
router.post(
    '/restaurants/:id/products',
    productsController.createRestaurantProduct
);

// Get specific product
router.get(
    '/restaurants/:id/products/:pid',
    productsController.getRestaurantProductById
);

// Update specific product
router.patch(
    '/restaurants/:id/products/:pid',
    productsController.updateRestaurantProduct
);

// Delete specific product
router.delete(
    '/restaurants/:id/products/:pid',
    productsController.deleteRestaurantProduct
);

module.exports = router;