const mongoose = require('mongoose');

const facilitySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    description: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ['classroom', 'seminar_hall', 'auditorium', 'lab', 'sports_ground', 'meeting_room', 'auditorium_hall', 'sports_hall', 'conference_hall'],
        required: true,
    },
    capacity: {
        type: Number,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    images: [{
        type: String, // URLs
    }],
    amenities: [{
        type: String,
    }],
    isAvailable: {
        type: Boolean,
        default: true,
    },
}, { timestamps: true });

module.exports = mongoose.model('Facility', facilitySchema);
