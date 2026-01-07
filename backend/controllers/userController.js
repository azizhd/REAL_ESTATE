const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || '123456789';
const jwt = require('jsonwebtoken');

// post /api/user/register
const bcrypt = require('bcrypt');

const createUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role: role || 'user'
    });

    await newUser.save();
    res.status(201).json({ success: true, message: 'User created successfully', user: newUser });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('favorites'); // populate full property objects
    res.json({ success: true, favorites: user.favorites || [] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


const addFavorite = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const user = await User.findById(req.user.id);
    if (!user.favorites.includes(propertyId)) {
      user.favorites.push(propertyId);
      await user.save();
    }
    res.json({ success: true, message: 'Property added to favorites' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const removeFavorite = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const user = await User.findById(req.user.id);
    user.favorites = user.favorites.filter(id => id.toString() !== propertyId);
    await user.save();
    res.json({ success: true, message: 'Property removed from favorites' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
module.exports = {
    createUser,
    getFavorites,
    addFavorite,
    removeFavorite
};


