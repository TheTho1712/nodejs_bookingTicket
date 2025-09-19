const express = require('express');
const router = express.Router();
const userAuth = require('../app/middlewares/userAuth');
const bookingController = require('../app/controllers/BookingController');

router.get('/:id', bookingController.cinema);

// Step 2: Select showtime
router.get('/:id/cinema/:cinemaId', bookingController.showtimes);

// Step 3: Select seats
router.get('/seats/:id', bookingController.seats);

// Step 4: Select food combos
router.get('/combos/:id', bookingController.selectCombos);

// Step 5: Create booking
router.post('/create', userAuth, bookingController.createBooking);

// Step 6: Booking confirmation
router.get('/confirmation/:id', userAuth, bookingController.confirmation)

module.exports = router;