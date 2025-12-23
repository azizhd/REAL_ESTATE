const Booking = require('../models/Booking');
const Property = require('../models/Property');

// POSt : Create a booking
const createBooking = async (req, res) => {
  try {
    const { property, user, startDate, endDate } = req.body;

    if (!property || !user || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const booking = await Booking.create({
      property,
      user,
      startDate,
      endDate
    });

    res.status(201).json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};



    const deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

        if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Access denied' });
        }
        await booking.remove();
        res.json({ success: true, message: 'Booking deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });

    }
};


module.exports = {
    createBooking,
    deleteBooking
};
