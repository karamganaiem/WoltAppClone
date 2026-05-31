// Import our volatile memory arrays to test access
const memoryStore = require('../data/memoryStore');

const getStatus = (req, res) => {
    // We are returning JSON directly as required by the assignment
    res.status(200).json({ 
        message: 'Node.js MVC Server is running!',
        memoryStatus: 'Volatile store initialized successfully',
        dataStoreKeys: Object.keys(memoryStore) // Just to prove it loaded
    });
};

module.exports = {
    getStatus
};