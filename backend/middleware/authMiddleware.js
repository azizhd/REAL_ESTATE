const jwt = require('jsonwebtoken');
const User = require('../models/User'); // your user model

const authenticateToken = async (req, res, next) => {
    const authHeader = req.headers['authorization'];
   const token = authHeader?.split(' ')[1]; // Bearer TOKEN

    if (!token) return res.status(401).json({ success: false, message: 'Access token required' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // JWT_SECRET in .env
        const user = await User.findById(decoded.id);
        if (!user) return res.status(401).json({ success: false, message: 'User not found' });

        // Attach only necessary info
        req.user = { id: decoded.id, role: decoded.role }; 
        next();
    } catch (err) {
        console.error(err);
        return res.status(403).json({ success: false, message: 'Invalid token' });
    }
};

module.exports = authenticateToken;
