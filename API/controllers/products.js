const memoryStore = require('../data/memoryStore');
const tcpClient = require('../services/tcpClient'); // Import your new TCP client
const crypto = require('crypto');
const idMapper = require('../services/idMapping');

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
// NOTE: Made this function async to handle the TCP request
const getRestaurantProductById = async (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;
    
    // Extract user ID from headers as per Ex3 instructions [cite: 178]
    const userId = req.headers['x-user-id']; 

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

    // --- C++ Recommendation Server Integration (MAPPED) ---
    if (userId) {
        try {
            // Translate the string UUIDs into integers so the C++ server doesn't crash or reject them
            const cppUserId = idMapper.getOrAssignIntId(userId);
            const cppProductId = idMapper.getOrAssignIntId(productId);

            // According to Ex2 protocol: PATCH is used if the user already exists[cite: 497].
            let response = await tcpClient.sendCommand(`PATCH ${cppUserId} ${cppProductId}`);
            console.log(`[TCP BRIDGE] C++ Server replied to PATCH:`, response);
            
            // If PATCH returns 404, the user doesn't exist yet, so we POST them instead[cite: 494, 512, 513].
            if (response === '404 Not Found') {
                let postResponse = await tcpClient.sendCommand(`POST ${cppUserId} ${cppProductId}`);
                console.log(`[TCP BRIDGE] C++ Server replied to POST:`, postResponse);
            }
        } catch (err) {
            console.error('TCP Server Error: Could not update recommendations.', err);
            // We catch the error but don't return a 500 to the client. 
            // The user should still see the product even if the rec engine is down.
        }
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