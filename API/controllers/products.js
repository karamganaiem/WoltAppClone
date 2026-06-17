const Product = require('../models/products'); 
const Restaurant = require('../models/restaurants'); 
const tcpClient = require('../utils/tcpClient'); 
const crypto = require('crypto');
const idMapper = require('../utils/idMapping');

// Return all products that belong to a specific restaurant
const getRestaurantProducts = (req, res) => {
    const restaurantId = req.params.id;
    const products = Product.findByRestaurantId(restaurantId);
    res.json(products);
};

// Create a new product under a restaurant (POST)
const createRestaurantProduct = (req, res) => {
    const restaurantId = req.params.id;
    
    // EXTRACT EXPANDED FIELDS (Image added, Category removed)
    const { name, description, price, imageUrl } = req.body;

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

    // Validate price limit
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
        return res.status(400).json({
            error: 'Price must be a positive number'
        });
    }

    // INCLUDE ALL FIELDS IN SAVED OBJECT
    const product = {
        id: crypto.randomUUID(),
        restaurantId: restaurantId,
        name: name,
        description: description,
        price: priceNum,
        imageUrl: imageUrl || ''
    };

    Product.create(product);

    res
        .location(`/api/restaurants/${restaurantId}/products/${product.id}`)
        .status(201)
        .end();
};

// Return a specific product by id
const getRestaurantProductById = async (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;
    
    // Extract user ID from headers
    const userId = req.headers['x-user-id']; 

    const product = Product.findById(productId);

    if (!product || product.restaurantId !== restaurantId) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    // Server Integration
    if (userId) {
        try {
            // Translate the string UUIDs into integers
            const cppUserId = idMapper.getOrAssignIntId(userId);
            const cppProductId = idMapper.getOrAssignIntId(productId);

            // PATCH is used if the user already exists
            let response = await tcpClient.sendCommand(`PATCH ${cppUserId} ${cppProductId}`);
            console.log(`[TCP BRIDGE] Server replied to PATCH:`, response);
            
            // If PATCH returns 404, the user doesn't exist yet
            if (response === '404 Not Found') {
                let postResponse = await tcpClient.sendCommand(`POST ${cppUserId} ${cppProductId}`);
                console.log(`[TCP BRIDGE] Server replied to POST:`, postResponse);
            }
        } catch (err) {
            console.error('[TCP BRIDGE] Server Error: Could not update recommendations.', err);
        }
    }

    res.json(product);
};

// Update product details (PATCH)
const updateRestaurantProduct = (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;
    
    // EXTRACT EXPANDED FIELDS
    const { name, description, price, imageUrl } = req.body;

    const product = Product.findById(productId);

    if (!product || product.restaurantId !== restaurantId) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    // BUILD UPDATE OBJECT DYNAMICALLY
    const updateData = {};
    if (name !== undefined) {
        if (name.trim() === '') {
            return res.status(400).json({ error: 'Name cannot be empty' });
        }
        updateData.name = name;
    }

    if (description !== undefined) updateData.description = description;

    if (price !== undefined) {
        const priceNum = parseFloat(price);
        if (isNaN(priceNum) || priceNum <= 0) {
            return res.status(400).json({ error: 'Price must be a positive number' });
        }
        updateData.price = priceNum;
    }

    // MAP URL TO OBJECT IF PROVIDED
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl;

    Product.update(productId, updateData);

    res.status(204).send();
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