const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/propertyController');
const reviewController = require('../controllers/reviewController');
const authenticateToken = require('../middleware/authMiddleware');

// Public routes
router.get('/', propertyController.getAllProperties);
router.get('/search', propertyController.searchProperty);
router.get('/:propertyId/reviews', propertyController.getPropertyReviews);

// Reviews
router.post('/:id/reviews', authenticateToken, reviewController.createReview);
router.delete('/reviews/:reviewId', authenticateToken, reviewController.deleteReviewById);


// Admin routes
router.post('/', authenticateToken, propertyController.createProperty);
router.put('/:id', authenticateToken, propertyController.updateProperty);
router.delete('/:id', authenticateToken, propertyController.deleteProperty);

module.exports = router;
