const mongoose = require('mongoose');

// Mongoose schema and model replacing in-memory storage
const orderSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    items: { type: Array, default: [] }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);

// Create and store a new order
const create = async (order) => {
    const newOrder = await Order.create(order);
    return newOrder;
};

// Return all stored orders
const getAll = async () => {
    return await Order.find();
};

// Return all orders belonging to a specific user
const findByUserId = async (userId) => {
    return await Order.find({ userId: userId });
};

// Find a specific order by its unique identifier
const findById = async (id) => {
    const order = await Order.findById(id);
    return order || null;
};

// Update an existing order
const update = async (id, updatedData) => {
    const order = await findById(id);

    if (!order) {
        return null;
    }

    const updatedOrder = await Order.findByIdAndUpdate(id, updatedData, { new: true });

    return updatedOrder;
};

// Remove an order from storage
const remove = async (id) => {
    const order = await findById(id);

    if (!order) {
        return false;
    }

    await Order.findByIdAndDelete(id);

    return true;
};

module.exports = {
    create,
    getAll,
    findByUserId,
    findById,
    update,
    remove,
};