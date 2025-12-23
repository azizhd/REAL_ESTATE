const Review = require('../models/Review');
const mongoose = require('mongoose');
const Property = require('../models/Property');



// Create review
const createReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const propertyId = req.params.id; // get property ID from URL
        const userId = req.user.id; // set by your auth middleware

        if (!propertyId) {
            return res.status(400).json({ success: false, message: "Property is required" });
        }
        if (!userId) {
            return res.status(401).json({ success: false, message: "User not authenticated" });
        }

        const review = await Review.create({ property: propertyId, user: userId, rating, comment });

        const propertyDoc = await Property.findById(propertyId);
        if (propertyDoc) {
            propertyDoc.reviews.push(review._id);
            await propertyDoc.save();
        }

        res.status(201).json({ success: true, review });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

const deleteReviewById = async (req, res) => {
  try {
    const reviewId = req.params.reviewId;

    if (req.user.role !== 'admin') {
  return res.status(403).json({ success: false, message: 'Admin only' });
    }
    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }


    // Remove review reference from property
    await Property.findByIdAndUpdate(
      review.property,
      { $pull: { reviews: review._id } }
    );

    await review.deleteOne();

    res.json({ success: true, message: 'Review deleted successfully' });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createReview,
  deleteReviewById
};






module.exports = {
    createReview,
    deleteReviewById
};