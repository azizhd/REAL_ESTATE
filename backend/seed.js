// seed.js
const mongoose = require('mongoose');
const User = require('./models/User');
const Property = require('./models/Property');
const Booking = require('./models/Booking');
const Payment = require('./models/Payment');
const Review = require('./models/Review');

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect('mongodb://127.0.0.1:27017/realestate');
        console.log('Connected to MongoDB');

        // Clear existing collections
        await User.deleteMany({});
        await Property.deleteMany({});
        await Booking.deleteMany({});
        await Payment.deleteMany({});
        await Review.deleteMany({});
        console.log('Existing data cleared');

        // Create a test user
        const user = await User.create({
            username: 'admin',
            email: 'admin@test.com',
            password: '123456', // For production, hash passwords!
            role: 'admin'
        });

        // Create a test property
        const property = await Property.create({
            title: 'Test House',
            description: 'Nice property',
            price: 100000,
            location: 'Tunis',
            imageUrl: 'https://example.com/test.jpg'
        });

        // Create a test booking
        await Booking.create({
            property: property._id,
            user: user._id,
            startDate: new Date(),
            endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week later
            status: 'pending'
        });

        // Create a test payment
        await Payment.create({
            property: property._id,
            user: user._id,
            amount: 100000,
            paymentMethod: 'card',
            status: 'success'
        });

        // Create a test review
        await Review.create({
            property: property._id,
            user: user._id,
            rating: 5,
            comment: 'Great property!'
        });

        console.log('All test documents created successfully!');
    } catch (err) {
        console.error('Seeding error:', err);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
    }
}

// Run the seeding
seedDatabase();
