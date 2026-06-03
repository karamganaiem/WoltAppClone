// In-memory order storage
const orders = [];

// Create and store a new order
const create = (order) => {
    orders.push(order);
    return order;
};

// Return all stored orders
const getAll = () => {
    return orders;
};

// Return all orders belonging to a specific user
const findByUserId = (userId) => {
    return orders.filter(order => order.userId === userId);
};

// Find a specific order by its unique identifier
const findById = (id) => {
    return orders.find(order => order.id === id) || null;
};

// Update an existing order
const update = (id, updatedData) => {
    const order = findById(id);

    if (!order) {
        return null;
    }

    Object.assign(order, updatedData);

    return order;
};

// Remove an order from storage
const remove = (id) => {
    const index = orders.findIndex(order => order.id === id);

    if (index === -1) {
        return false;
    }

    orders.splice(index, 1);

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