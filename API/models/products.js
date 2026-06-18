// In-memory product storage
const products = [];

// Return all stored products
const getAll = () => {
    return products;
};

// Return all products belonging to a restaurant
const findByRestaurantId = (restaurantId) => {
    return products.filter(product => product.restaurantId === restaurantId);
};

// Find a specific product by id
const findById = (id) => {
    return products.find(product => product.id === id) || null;
};

// Return all products matching a specific category
const findByCategory = (category) => {
    return products.filter(product => product.category === category);
};

// Create and store a new product
const create = (product) => {
    products.push(product);
    return product;
};

// Update an existing product
const update = (id, data) => {
    const product = findById(id);
    if (!product) return null;
    Object.assign(product, data);
    return product;
};

// Remove a product
const remove = (id) => {
    const index = products.findIndex(product => product.id === id);
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
};

// Remove all products belonging to a restaurant
const removeByRestaurantId = (restaurantId) => {
    for (let i = products.length - 1; i >= 0; i--) {
        if (products[i].restaurantId === restaurantId) {
            products.splice(i, 1);
        }
    }
};

module.exports = {
    products, // Exported for the seed script
    getAll,
    findByRestaurantId,
    findById,
    findByCategory,
    create,
    update,
    remove,
    removeByRestaurantId
};