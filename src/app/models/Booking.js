const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    showtimeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Showtime', required: true },
    seats: [String],
    foodCombos: [{
        comboId: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodCombo' },
        quantity: { type: Number, default: 1 }
    }],
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'paid', 'cancelled'], default: 'pending' },
    paymentMethod: { type: String },
    paymentId: { type: String },
}, {
    timestamps: true
});

module.exports = mongoose.model('Booking', BookingSchema);