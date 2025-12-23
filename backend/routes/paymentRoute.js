const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const authenticateToken = require('../middleware/authMiddleware');

// Protected route to create a payment
router.post('/', authenticateToken, paymentController.createPayment);

// Protected route to get user payments
router.get('/ :userId', authenticateToken, paymentController.getUserPayments);

module.exports = router;
