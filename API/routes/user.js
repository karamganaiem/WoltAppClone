const express = require('express');
const router = express.Router();
const userController = require('../controllers/user');

/**
 * @route   POST /api/users
 * @desc    Register a new user
 * @access  Public
 */
router.post('/', userController.createUser);

/**
 * @route   GET /api/users/:id
 * @desc    Get user details by ID
 * @access  Public (or Protected depending on your setup)
 */
router.get('/:id', userController.getUser);


module.exports = router;