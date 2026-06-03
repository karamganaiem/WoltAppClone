const memoryStore = require('../data/memoryStore');

const createOrder = (req, res) => {
    const order = {
        id: Date.now().toString(),
        items: req.body.items || []
    };

    memoryStore.orders.push(order);

    return res.status(201).json(order);
};

const getOrders = (req, res) => {
    return res.json(memoryStore.orders);
};

module.exports = {
    createOrder,
    getOrders
};