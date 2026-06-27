const Product = require('../models/products');
const Restaurant = require('../models/restaurants');

const globalSearch = async (req, res) => {
    try {
        const searchTerm = req.params.query;
        // Native MongoDB case-insensitive regex search pattern
        const searchRegex = new RegExp(searchTerm, 'i');

        // Safely search Products (falling back to empty string if missing)
        const matchedProducts = await Product.find({
            $or: [
                { name: { $regex: searchRegex } },
                { description: { $regex: searchRegex } }
            ]
        });

        // Safely search Restaurants
        const matchedRestaurants = await Restaurant.find({
            $or: [
                { name: { $regex: searchRegex } },
                { description: { $regex: searchRegex } }
            ]
        });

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