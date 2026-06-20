const Product = require('../models/products'); 
const Restaurant = require('../models/restaurants'); 
const tcpClient = require('../utils/tcpClient'); 
const crypto = require('crypto');
const idMapper = require('../utils/idMapping');

const multer = require('multer');
const path = require('path');
const fs = require('fs');

// HARDCODED CATEGORIES (Exactly 12)
const ALLOWED_CATEGORIES = [
    "Starters", "Mains", "Sides", "Salads", 
    "Soups", "Desserts", "Beverages", "Bakery", 
    "Kids Menu", "Vegan Options", "Specials", "Extras"
];

// Configure multer to store files in the 'uploads' folder
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = './uploads'; // Keeps it unified with your restaurants upload directory
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir); // Create the folder if it doesn't exist
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Use unique timestamp names
    }
});

// Setup a single file interceptor field matching the key 'imageFile'
const upload = multer({ storage: storage }).single('imageFile');

// Return all products that belong to a specific restaurant
const getRestaurantProducts = (req, res) => {
    const restaurantId = req.params.id;
    const categoryQuery = req.query.category; 
    
    let products = Product.findByRestaurantId(restaurantId);
    
    if (categoryQuery) {
        products = products.filter(p => p.category === categoryQuery);
    }
    
    res.json(products);
};

// Create a new product under a restaurant (POST)
const createRestaurantProduct = (req, res) => {
    const restaurantId = req.params.id;

    // RUN MULTER TO CAPTURE FILE INTERCEPTIONS FIRST
    upload(req, res, (err) => {
        if (err) {
            console.error("Multer error creating product:", err.message);
            return res.status(400).json({ error: "Failed to upload product image file." });
        }

        const { name, description, price, category } = req.body;

        // Verify restaurant exists
        const restaurant = Restaurant.findById(restaurantId);
        if (!restaurant) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            return res.status(404).json({
                error: 'Restaurant not found'
            });
        }

        // Validate product name
        if (!name || name.trim() === '') {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            return res.status(400).json({
                error: 'Name is required'
            });
        }

        // Validate price limit
        const priceNum = parseFloat(price);
        if (isNaN(priceNum) || priceNum <= 0) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            return res.status(400).json({
                error: 'Price must be a positive number'
            });
        }

        // STRICT ENUM VALIDATION
        if (!category || !ALLOWED_CATEGORIES.includes(category)) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            return res.status(400).json({ 
                error: `Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}` 
            });
        }

        // Grab file stream path location if uploaded, or fallback to empty string
        const imageUrl = req.file ? req.file.path : '';

        const product = {
            id: crypto.randomUUID(),
            restaurantId: restaurantId,
            name: name,
            description: description,
            price: priceNum,
            imageUrl: imageUrl, // Storing disk reference string
            category: category
        };

        Product.create(product);

        res
            .location(`/api/restaurants/${restaurantId}/products/${product.id}`)
            .status(201)
            .end();
    });
};

// Return a specific product by id
const getRestaurantProductById = async (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;
    const userId = req.headers['x-user-id']; 

    const product = Product.findById(productId);

    if (!product || product.restaurantId !== restaurantId) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    if (userId) {
        try {
            const cppUserId = idMapper.getOrAssignIntId(userId);
            const cppProductId = idMapper.getOrAssignIntId(productId);

            let response = await tcpClient.sendCommand(`PATCH ${cppUserId} ${cppProductId}`);
            console.log(`[TCP BRIDGE] Server replied to PATCH:`, response);
            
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
    
    upload(req, res, (err) => {
        if (err) {
            console.error("Multer error updating product:", err.message);
            return res.status(400).json({ error: "Failed to upload product image file." });
        }

        const { name, description, price, category } = req.body;
        const product = Product.findById(productId);

        if (!product || product.restaurantId !== restaurantId) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            return res.status(404).json({
                error: 'Product not found'
            });
        }

        // BUILD UPDATE OBJECT DYNAMICALLY
        const updateData = {};
        if (name !== undefined) {
            if (name.trim() === '') {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(400).json({ error: 'Name cannot be empty' });
            }
            updateData.name = name;
        }

        if (description !== undefined) updateData.description = description;

        if (price !== undefined) {
            const priceNum = parseFloat(price);
            if (isNaN(priceNum) || priceNum <= 0) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(400).json({ error: 'Price must be a positive number' });
            }
            updateData.price = priceNum;
        }

        // Check if a new file stream was provided from the laptop
        if (req.file) {
            updateData.imageUrl = req.file.path;
        }

        // STRICT ENUM VALIDATION FOR UPDATE
        if (category !== undefined) {
            if (!ALLOWED_CATEGORIES.includes(category)) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(400).json({ 
                    error: `Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}` 
                });
            }
            updateData.category = category;
        }

        Product.update(productId, updateData);
        res.status(204).send();
    });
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

    // Clean up local product file asset from disk before running eviction
    if (product.imageUrl && fs.existsSync(product.imageUrl)) {
        try {
            fs.unlinkSync(product.imageUrl);
        } catch (fileErr) {
            console.error("Failed to delete product image asset:", fileErr.message);
        }
    }

    Product.remove(productId);
    res.status(204).send();
};

const getAllProducts = (req, res) => {
    let products = Product.getAll(); 

    if (!products || products.length === 0) {
        console.log("[DEBUG] Flat product array is empty. Extracting from restaurants...");
        const allRestaurants = Restaurant.restaurants || [];
        
        products = allRestaurants.reduce((masterList, rest) => {
            if (rest.products && Array.isArray(rest.products)) {
                const productsWithRestId = rest.products.map(p => ({
                    ...p,
                    restaurantId: rest.id 
                }));
                return masterList.concat(productsWithRestId);
            }
            return masterList;
        }, []);
    }

    res.json(products);
};

module.exports = {
    getRestaurantProducts,
    createRestaurantProduct,
    getRestaurantProductById,
    updateRestaurantProduct,
    deleteRestaurantProduct,
    getAllProducts
};