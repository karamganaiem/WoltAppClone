const Order = require('../models/orders');
const User = require('../models/user');

// Create a new order
const createOrder = async (req, res) => {
    try {
        const userId = req.headers['user-id'];
        
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const orderData = {
            userId: userId,
            items: req.body.items || []
        };

        const order = await Order.create(orderData);
        return res.status(201).json(order);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// Return all orders for a user
const getOrders = async (req, res) => {
    try {
        const userId = req.headers['user-id'];
        
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const orders = await Order.findByUserId(userId);
        return res.json(orders);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// Return a specific order by id
const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.headers['user-id'];

        const order = await Order.findById(id);

        if (!order || order.userId !== userId) {
            return res.status(404).json({ error: 'Order not found' });
        }

        return res.status(200).json(order);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// Update an existing order
const updateOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.headers['user-id'];

        const order = await Order.findById(id);

        if (!order || order.userId !== userId) {
            return res.status(404).json({ error: 'Order not found' });
        }

        await Order.update(id, req.body);
        return res.status(204).send();
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// Delete an existing order
const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.headers['user-id'];

        const order = await Order.findById(id);

        if (!order || order.userId !== userId) {
            return res.status(404).json({ error: 'Order not found' });
        }

        await Order.remove(id);
        return res.status(204).send();
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createOrder,
    getOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};