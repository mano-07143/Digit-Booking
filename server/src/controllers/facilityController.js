const Facility = require('../models/Facility');

// @desc    Get all facilities
// @route   GET /api/facilities
const getFacilities = async (req, res) => {
    try {
        const facilities = await Facility.find({});
        res.json(facilities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single facility
// @route   GET /api/facilities/:id
const getFacilityById = async (req, res) => {
    try {
        const facility = await Facility.findById(req.params.id);
        if (facility) {
            res.json(facility);
        } else {
            res.status(404).json({ message: 'Facility not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a facility
// @route   POST /api/facilities
// @access  Admin
const createFacility = async (req, res) => {
    const { name, description, type, capacity, location, amenities } = req.body;

    try {
        const facilityExists = await Facility.findOne({ name });
        if (facilityExists) {
            return res.status(400).json({ message: 'Facility already exists' });
        }

        const facility = await Facility.create({
            name,
            description,
            type,
            capacity,
            location,
            amenities,
        });

        res.status(201).json(facility);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a facility
// @route   PUT /api/facilities/:id
// @access  Admin
const updateFacility = async (req, res) => {
    try {
        const facility = await Facility.findById(req.params.id);

        if (facility) {
            facility.name = req.body.name || facility.name;
            facility.description = req.body.description || facility.description;
            facility.type = req.body.type || facility.type;
            facility.capacity = req.body.capacity || facility.capacity;
            facility.location = req.body.location || facility.location;
            facility.amenities = req.body.amenities || facility.amenities;
            facility.isAvailable = req.body.isAvailable !== undefined ? req.body.isAvailable : facility.isAvailable;

            const updatedFacility = await facility.save();
            res.json(updatedFacility);
        } else {
            res.status(404).json({ message: 'Facility not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a facility
// @route   DELETE /api/facilities/:id
// @access  Admin
const deleteFacility = async (req, res) => {
    try {
        const facility = await Facility.findById(req.params.id);

        if (facility) {
            await facility.deleteOne();
            res.json({ message: 'Facility removed' });
        } else {
            res.status(404).json({ message: 'Facility not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getFacilities,
    getFacilityById,
    createFacility,
    updateFacility,
    deleteFacility,
};
