const express = require('express');
const router = express.Router();
const statusController = require('../controllers/statusController');

// Define the route and connect it to the controller method
router.get('/status', statusController.getStatus);

module.exports = router;