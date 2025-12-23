const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const authenticateToken = require('../middleware/authMiddleware');


// Public routes
// Protected routes
router.delete('/:reviewId', authenticateToken, reviewController.deleteReviewById);


module.exports = router;
