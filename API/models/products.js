const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    restaurantId: { 
        type: String, // Maps to the restaurant identifier
        required: true,
        index: true 
    },
    name: { 
        type: String, 
        required: true,
        trim: true 
    },
    description: { 
        type: String, 
        default: '' 
    },
    price: { 
        type: Number, 
        required: true,
        min: 0 
    },
    imageUrl: { 
        type: String, 
        default: '' 
    },
    category: { 
        type: String, 
        required: true 
    }
}, { versionKey: false });

const ProductModel = mongoose.model('Product', productSchema);

// --- Async Database Wrapper Operations ---

// Return all stored products
const getAll = async () => {
    return await ProductModel.find({});
};

// Return all products belonging to a restaurant
const findByRestaurantId = async (restaurantId) => {
    return await ProductModel.find({ restaurantId });
};

// Find a specific product by its native MongoDB identifier (_id)
const findById = async (id) => {
    return await ProductModel.findById(id);
};

// Return all products matching a specific category
const findByCategory = async (category) => {
    return await ProductModel.find({ category });
};

// Create and store a new product
const create = async (productData) => {
    const product = new ProductModel(productData);
    return await product.save();
};

// Update an existing product using its native _id
const update = async (id, data) => {
    return await ProductModel.findByIdAndUpdate(
        id, 
        { $set: data }, 
        { new: true }
    );
};

// Remove a product using its native _id
const remove = async (id) => {
    const result = await ProductModel.findByIdAndDelete(id);
    return result !== null;
};

// Remove all products belonging to a restaurant
const removeByRestaurantId = async (restaurantId) => {
    await ProductModel.deleteMany({ restaurantId });
};

module.exports = {
    ProductModel,
    getAll,
    findByRestaurantId,
    findById,
    findByCategory,
    create,
    update,
    remove,
    removeByRestaurantId
};