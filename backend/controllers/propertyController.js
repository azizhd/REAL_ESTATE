const Property = require('../models/Property');
const Review = require('../models/Review');

// GET /api/maison
const getAllProperties = async (req, res) => {
    try {
        const properties = await Property.find();
        res.json({ success: true, properties });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
const getPropertyReviews = async (req, res) => {
    try {
        const property = await Property.findById(req.params.propertyId)
            .populate({
                path: 'reviews',
                populate: { path: 'user', select: 'username' } // Populate user inside each review
            });

        if (!property) {
            return res.status(404).json({ success: false, message: 'Property not found' });
        }

        res.json({ success: true, reviews: property.reviews });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// POST /api/properties
const createProperty = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Access denied' });
        }

        const { title, description, price, location, imageUrl, status } = req.body;

        const newProperty = new Property({
            title,
            description,
            price,
            location,
            imageUrl,
            status
        });

        await newProperty.save();
        res.status(201).json({ success: true, message: 'Property created successfully', property: newProperty });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// PUT /api/properties/:id
const updateProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ success: false, message: 'Property not found' });

        // Only admin can change general info
        if (req.user.role !== 'admin') {
            // Allow only status update to "unavailable"
            if (req.body.status === 'unavailable') {
                property.status = 'unavailable';
                await property.save();
                return res.json({ success: true, message: 'Property updated', property });
            } else {
                return res.status(403).json({ success: false, message: 'Access denied' });
            }
        }

        // Admin updates normally
        Object.assign(property, req.body);
        await property.save();
        res.json({ success: true, message: 'Property updated', property });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};


// DELETE /api/properties/:id
const deleteProperty = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Access denied' });
        }

        const property = await Property.findByIdAndDelete(req.params.id);
        if (!property) {
            return res.status(404).json({ success: false, message: 'Property not found' });
        }

        res.json({ success: true, message: 'Property deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
   
};
//api/houses/search?location tunis
const searchProperty = async (req, res) => {
    try {
        const { title, location } = req.query;

        const filter = {};
        if (title) filter.title = { $regex: title, $options: 'i' }; // 'i' for case-insensitive
        if (location) filter.location = { $regex: location, $options: 'i' };

        const properties = await Property.find(filter);

        if (!properties.length) {
            return res.status(404).json({ success: false, message: 'No properties found' });
        }

        res.json({ success: true, properties });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// POST /api/properties/:id/reviews
const addReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const propertyId = req.params.id || req.params.propertyId; // Handle both :id and :propertyId route params
        
        // Check if user is authenticated and handle different token payload structures
        console.log("addReview called. User:", req.user, "Body:", req.body); // Debug log

        if (!req.user) {
            return res.status(401).json({ success: false, message: 'User not authenticated' });
        }
        const userId = req.user.userId || req.user.id || req.user._id;

        if (!userId) {
            return res.status(401).json({ success: false, message: 'User ID not found in token' });
        }

        const property = await Property.findById(propertyId);
        if (!property) {
            return res.status(404).json({ success: false, message: 'Property not found' });
        }

        const newReview = new Review({
            user: userId,
            property: propertyId,
            rating: Number(rating),
            comment
        });

        await newReview.save();

        property.reviews.push(newReview._id);
        await property.save();

        await newReview.populate('user', 'username');

        res.status(201).json({ success: true, message: 'Review added', review: newReview });
    } catch (error) {
        console.error(error);
        // Send the specific error message for easier debugging
        res.status(500).json({ success: false, message: error.message || 'Server error' });
    }
};



module.exports = {
    getAllProperties,
    createProperty,
    updateProperty,
    deleteProperty,
    searchProperty,
    getPropertyReviews,
    addReview

};
