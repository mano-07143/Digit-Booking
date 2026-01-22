const Booking = require('../models/Booking');

// Utility to check for overlapping bookings
const isConflict = async (facilityId, date, startTime, endTime) => {
    const overlapping = await Booking.findOne({
        facility: facilityId,
        date: date,
        status: { $in: ['pending', 'approved'] },
        $or: [
            {
                startTime: { $lt: endTime },
                endTime: { $gt: startTime },
            },
        ],
    });
    return !!overlapping;
};

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
    const { facility, date, startTime, endTime, purpose } = req.body;

    if (endTime <= startTime) {
        return res.status(400).json({ message: 'End time must be after start time' });
    }

    try {
        const conflict = await isConflict(facility, date, startTime, endTime);

        if (conflict) {
            return res.status(400).json({ message: 'Selected time slot is already booked or pending approval.' });
        }

        const booking = await Booking.create({
            user: req.user._id,
            facility,
            date,
            startTime,
            endTime,
            purpose,
        });

        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user's bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate('facility');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all bookings (Admin/Faculty)
// @route   GET /api/bookings
// @access  Admin/Faculty
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({}).populate('user', 'name email').populate('facility');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update booking status (Approve/Reject)
// @route   PUT /api/bookings/:id/status
// @access  Admin/Faculty
const updateBookingStatus = async (req, res) => {
    const { status, rejectionReason } = req.body;

    try {
        const booking = await Booking.findById(req.params.id);

        if (booking) {
            booking.status = status;
            if (rejectionReason) booking.rejectionReason = rejectionReason;

            const updatedBooking = await booking.save();
            res.json(updatedBooking);
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cancel a booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private (Owner only)
const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (booking) {
            if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
                return res.status(401).json({ message: 'Not authorized to cancel this booking' });
            }

            booking.status = 'cancelled';
            const updatedBooking = await booking.save();
            res.json(updatedBooking);
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooking,
    getMyBookings,
    getAllBookings,
    updateBookingStatus,
    cancelBooking,
};
