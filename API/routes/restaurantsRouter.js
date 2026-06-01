const express = require('express');
const router = express.Router();

const restaurantsController = require('../controllers/restaurantsController');

// Return all restaurants in the system
router.get('/restaurants', restaurantsController.getAllRestaurants);

// Return a specific restaurant by id
router.get('/restaurants/:id', restaurantsController.getRestaurantById);

// Create a new restaurant
router.post('/restaurants', restaurantsController.createRestaurant);

// Update restaurant details
router.patch('/restaurants/:id', restaurantsController.updateRestaurant);

// Delete restaurant by id
router.delete('/restaurants/:id', restaurantsController.deleteRestaurant);

module.exports = router;