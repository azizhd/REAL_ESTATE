const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const authenticateToken = require('../middleware/authMiddleware');

router.post('/', bookingController.createBooking);
//admin only
router.delete('/:id', authenticateToken, bookingController.deleteBooking);

module.exports = router;
