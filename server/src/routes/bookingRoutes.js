const express = require('express');
const {
    createBooking,
    getMyBookings,
    getAllBookings,
    updateBookingStatus,
    cancelBooking,
} = require('../controllers/bookingController');
const { protect, admin, facultyOrAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .get(protect, facultyOrAdmin, getAllBookings)
    .post(protect, createBooking);

router.get('/mybookings', protect, getMyBookings);

router.put('/:id/status', protect, facultyOrAdmin, updateBookingStatus);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
