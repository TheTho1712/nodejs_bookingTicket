const express = require('express');
const router = express.Router();

const ProfileController = require('../app/controllers/ProfileController');

router.get('/delete-booking/:id', ProfileController.deleteBooking);
router.post('/update', ProfileController.updateProfile);
router.get('/me', ProfileController.profile);

module.exports = router;