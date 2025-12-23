const Payment = require('../models/Payment');
const Property = require('../models/Property');

// Create a payment
const createPayment = async (req, res) => {
  try {
    const { propertyId, amount, paymentMethod } = req.body;

    if (!req.user) return res.status(401).json({ success: false, message: "User not authenticated" });
    if (!propertyId) return res.status(400).json({ success: false, message: "Property is required" });

    const payment = await Payment.create({
      user: req.user._id,
      property: propertyId,
      amount,
      paymentMethod,
      status: "success",
    });

    res.status(201).json({ success: true, payment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get user payments
const getUserPayments = async (req, res) => {
  try {
    const userId = req.user._id; // use authenticated user
    const payments = await Payment.find({ user: userId }).populate('property');
    res.json({ success: true, payments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createPayment,
  getUserPayments
};
