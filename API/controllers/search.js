const User = require('../models/user');
const { decodeToken } = require('../utils/jwt');
const { calculateDistance } = require('../utils/distance');
const { ProductModel } = require('../models/products');
const { RestaurantModel } = require('../models/restaurants');

const globalSearch = async (req, res) => {
    console.log('=== SEARCH ENDPOINT HIT ===');
    try {
        const searchTerm = req.params.query;
        // Native MongoDB case-insensitive regex search pattern
        const searchRegex = new RegExp(searchTerm, 'i');

        // Safely search Products (falling back to empty string if missing)
        const matchedProducts = await ProductModel.find({
            $or: [
                { name: { $regex: searchRegex } },
                { description: { $regex: searchRegex } }
            ]
        });

        // Safely search Restaurants
        const matchedRestaurants = await RestaurantModel.find({
            $or: [
                { name: { $regex: searchRegex } },
                { description: { $regex: searchRegex } }
            ]
        });
        let restaurants = matchedRestaurants.map(doc =>
            doc.toObject ? doc.toObject({ virtuals: true }) : doc
        );

        const authHeader = req.headers.authorization;

        if (authHeader) {
            const token = authHeader.replace('Bearer ', '');
            const payload = decodeToken(token);

            if (payload) {
                const user = await User.findById(payload.id);

                if (user && user.latitude !== null && user.longitude !== null) {
                    restaurants = restaurants.map(rest => {
                        if (rest.latitude !== null && rest.longitude !== null) {
                            return {
                                ...rest,
                                distance: calculateDistance(
                                    user.latitude,
                                    user.longitude,
                                    rest.latitude,
                                    rest.longitude
                                )
                            };
                        }

                        return rest;
                    });
                }
            }
        }
        console.log('Search term:', searchTerm);
        console.log('Matched restaurants:', matchedRestaurants.length);
        console.log('Matched products:', matchedProducts.length);

        res.status(200).json({
            restaurants,
            products: matchedProducts
        });

    } catch (error) {
        res.status(500).json({ message: "Search error", error: error.message });
    }
};

module.exports = {
    globalSearch
};