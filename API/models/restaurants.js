const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true, 
        trim: true 
    },
    description: { 
        type: String, 
        default: '' 
    },
    latitude: { 
        type: Number, 
        default: null 
    },
    longitude: { 
        type: Number, 
        default: null 
    },
    imageUrl: { 
        type: String, 
        default: '' 
    },
    category: { 
        type: String, 
        required: true 
    },
    ownerId: {
        type: String, // Id of the user (admin/owner) who created this restaurant
        default: null,
        index: true
    }
}, { versionKey: false });

const RestaurantModel = mongoose.model('Restaurant', restaurantSchema);

// --- Async Database Wrapper Operations ---

const getAll = async () => {
    return await RestaurantModel.find({});
};

const findById = async (id) => {
    // Looks up the document using MongoDB's native unique identifier system
    return await RestaurantModel.findById(id);
};

// Find the restaurant owned by a specific user
const findByOwnerId = async (ownerId) => {
    return await RestaurantModel.findOne({ ownerId });
};

const create = async (restaurantData) => {
    const restaurant = new RestaurantModel(restaurantData);
    return await restaurant.save();
};

const update = async (id, data) => {
    return await RestaurantModel.findByIdAndUpdate(id, { $set: data }, { new: true });
};

const remove = async (id) => {
    const result = await RestaurantModel.findByIdAndDelete(id);
    return result !== null;
};

module.exports = {
    RestaurantModel, // Exported if app.js needs to cleanly inject direct seed values
    getAll,
    findById,
    findByOwnerId,
    create,
    update,
    remove
};