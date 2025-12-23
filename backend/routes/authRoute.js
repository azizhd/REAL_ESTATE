const express = require('express');
const router = express.Router();
const { registerUser, login } = require('../controllers/authController');

const authController = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', authController.login);

module.exports = router;
