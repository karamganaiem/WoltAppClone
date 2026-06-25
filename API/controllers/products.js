const Product = require('../models/products'); 
const Restaurant = require('../models/restaurants'); 
const tcpClient = require('../utils/tcpClient'); 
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
        const uploadDir = './uploads'; 
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir); 
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); 
    }
});

const upload = multer({ storage: storage }).single('imageFile');

// Return all products that belong to a specific restaurant
const getRestaurantProducts = async (req, res) => {
    try {
        const restaurantId = req.params.id;
        const categoryQuery = req.query.category; 
        
        // Find products matching the restaurant identifier string
        let products = await Product.findByRestaurantId(restaurantId);
        
        if (categoryQuery) {
            products = products.filter(p => p.category === categoryQuery);
        }
        
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch restaurant products." });
    }
};

// Create a new product under a restaurant (POST)
const createRestaurantProduct = (req, res) => {
    const restaurantId = req.params.id;

    upload(req, res, async (err) => {
        if (err) {
            console.error("Multer error creating product:", err.message);
            return res.status(400).json({ error: "Failed to upload product image file." });
        }

        const { name, description, price, category } = req.body;

        try {
            // Verify restaurant exists using native Mongoose lookups
            const restaurant = await Restaurant.findById(restaurantId);
            if (!restaurant) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(404).json({ error: 'Restaurant not found' });
            }

            if (!name || name.trim() === '') {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(400).json({ error: 'Name is required' });
            }

            const priceNum = parseFloat(price);
            if (isNaN(priceNum) || priceNum <= 0) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(400).json({ error: 'Price must be a positive number' });
            }

            if (!category || !ALLOWED_CATEGORIES.includes(category)) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(400).json({ 
                    error: `Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}` 
                });
            }

            const imageUrl = req.file ? req.file.path : '';

            const productData = {
                restaurantId: restaurantId, // Tied securely to the parent restaurant identifier
                name: name,
                description: description || '',
                price: priceNum,
                imageUrl: imageUrl, 
                category: category
            };

            const savedProduct = await Product.create(productData);

            // Returns the MongoDB native unique identifier dynamically (_id)
            res.location(`/api/restaurants/${restaurantId}/products/${savedProduct._id}`)
               .status(201)
               .end();

        } catch (dbErr) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            res.status(500).json({ error: "Failed to save product database layout entry." });
        }
    });
};

// Return a specific product by id
const getRestaurantProductById = async (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid; // This is a native 24-character hexadecimal MongoDB string hash
    const userId = req.headers['x-user-id']; 

    try {
        const product = await Product.findById(productId);

        if (!product || product.restaurantId !== restaurantId) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Bridge traffic to C++ recommendations system only if environment variables are set
        if (userId && process.env.CPP_SERVER_HOST) {
            try {
                // Mapping MongoDB document string IDs securely to numbers for the C++ TCP sockets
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
    } catch (err) {
        res.status(500).json({ error: "Failed to look up standard collection product details." });
    }
};

// Update product details (PATCH)
const updateRestaurantProduct = (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;
    
    upload(req, res, async (err) => {
        if (err) {
            console.error("Multer error updating product:", err.message);
            return res.status(400).json({ error: "Failed to upload product image file." });
        }

        const { name, description, price, category } = req.body;

        try {
            const product = await Product.findById(productId);

            if (!product || product.restaurantId !== restaurantId) {
                if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                return res.status(404).json({ error: 'Product not found' });
            }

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

            if (req.file) {
                updateData.imageUrl = req.file.path;
            }

            if (category !== undefined) {
                if (!ALLOWED_CATEGORIES.includes(category)) {
                    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                    return res.status(400).json({ 
                        error: `Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}` 
                    });
                }
                updateData.category = category;
            }

            await Product.update(productId, updateData);
            res.status(204).send();

        } catch (dbErr) {
            if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
            res.status(500).json({ error: "Failed to apply dynamic product matrix updates." });
        }
    });
};

// Delete a product by id
const deleteRestaurantProduct = async (req, res) => {
    const restaurantId = req.params.id;
    const productId = req.params.pid;

    try {
        const product = await Product.findById(productId);

        if (!product || product.restaurantId !== restaurantId) {
            return res.status(404).json({ error: 'Product not found' });
        }

        if (product.imageUrl && fs.existsSync(product.imageUrl)) {
            try {
                fs.unlinkSync(product.imageUrl);
            } catch (fileErr) {
                console.error("Failed to delete product image asset:", fileErr.message);
            }
        }

        await Product.remove(productId);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: "Failed to perform database document purge execution." });
    }
};

const getAllProducts = async (req, res) => {
    try {
        const products = await Product.getAll(); 
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: "Failed to pull complete flat layout query database values." });
    }
};

module.exports = {
    getRestaurantProducts,
    createRestaurantProduct,
    getRestaurantProductById,
    updateRestaurantProduct,
    deleteRestaurantProduct,
    getAllProducts
};