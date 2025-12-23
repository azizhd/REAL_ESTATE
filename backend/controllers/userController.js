const user = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || '123456789';
const jwt = require('jsonwebtoken');

// post /api/user/register
const createUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        const newUser = new user({
            username,
            email,
            password : hashedPassword,
            role:req.body.role || 'user'
        });
        await newUser.save();
        res.status(201).json({ success: true, message: 'User created successfully', user: newUser });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};


