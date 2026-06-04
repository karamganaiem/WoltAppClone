// API/controllers/searchController.js
const Product = require('../models/products');
const Restaurant = require('../models/restaurants'); // Assuming you have this model

const globalSearch = (req, res) => {
    try {
        const searchTerm = req.params.query.toLowerCase();

        // Safely search Products (falling back to empty string if missing)
        const matchedProducts = Product.getAll().filter(product => 
            (product.name || "").toLowerCase().includes(searchTerm) || 
            (product.description || "").toLowerCase().includes(searchTerm)
        );

        // Safely search Restaurants
        const matchedRestaurants = Restaurant.getAll().filter(restaurant => 
            (restaurant.name || "").toLowerCase().includes(searchTerm) || 
            (restaurant.description || "").toLowerCase().includes(searchTerm)
        );

        res.status(200).json({
            restaurants: matchedRestaurants,
            products: matchedProducts
        });

    } catch (error) {
        res.status(500).json({ message: "Search error", error: error.message });
    }
};

module.exports = {
    globalSearch
}; 