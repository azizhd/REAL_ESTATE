const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const userController = require('../controllers/userController');

// Favorites
router.get('/favorites', authenticateToken, userController.getFavorites);
router.post('/favorites/:propertyId', authenticateToken, userController.addFavorite);
router.delete('/favorites/:propertyId', authenticateToken, userController.removeFavorite);

module.exports = router;
