// API/routes/search.js
const express = require('express');
const router = express.Router();
const searchController = require('../controllers/search');

// The colon ':' creates a dynamic route parameter named "query"
// This matches http://foo.com/api/search/burger
router.get('/:query', searchController.globalSearch);

module.exports = router;