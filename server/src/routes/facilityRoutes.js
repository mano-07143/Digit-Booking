const express = require('express');
const {
    getFacilities,
    getFacilityById,
    createFacility,
    updateFacility,
    deleteFacility,
} = require('../controllers/facilityController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .get(getFacilities)
    .post(protect, admin, createFacility);

router.route('/:id')
    .get(getFacilityById)
    .put(protect, admin, updateFacility)
    .delete(protect, admin, deleteFacility);

module.exports = router;
