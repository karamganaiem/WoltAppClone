const Order = require('../models/orders');
const User = require('../models/user');
const crypto = require('crypto');

// Create a new order and store it in memory
const createOrder = (req, res) => {
    const userId = req.headers['user-id'];

    const user = User.findById(userId);

    if (!user) {
        return res.status(404).json({
            error: 'User not found'
        });
    }

    const order = {
        id: crypto.randomUUID(),
        userId: userId,
        items: req.body.items || []
    };

    Order.create(order);

    return res.status(201).json(order);
};

// Return all orders currently stored in memory
const getOrders = (req, res) => {
    const userId = req.headers['user-id'];

    const user = User.findById(userId);

    if (!user) {
        return res.status(404).json({
            error: 'User not found'
        });
    }

    return res.json(Order.findByUserId(userId));
};

// Return a specific order by id
const getOrderById = (req, res) => {
    const { id } = req.params;
    const userId = req.headers['user-id'];

    const order = Order.findById(id);

    if (!order || order.userId !== userId) {
        return res.status(404).json({
            error: 'Order not found'
        });
    }

    return res.status(200).json(order);
};

// Update an existing order
const updateOrder = (req, res) => {
    const { id } = req.params;
    const userId = req.headers['user-id'];

    const order = Order.findById(id);

    if (!order || order.userId !== userId) {
        return res.status(404).json({
            error: 'Order not found'
        });
    }

    Order.update(id, req.body);

    return res.status(204).send();
};

// Delete an existing order
const deleteOrder = (req, res) => {
    const { id } = req.params;
    const userId = req.headers['user-id'];

    const order = Order.findById(id);

    if (!order || order.userId !== userId) {
        return res.status(404).json({
            error: 'Order not found'
        });
    }

    Order.remove(id);

    return res.status(204).send();
};

module.exports = {
    createOrder,
    getOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};