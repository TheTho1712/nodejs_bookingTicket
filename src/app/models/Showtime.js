const mongoose = require('mongoose');

const ShowtimeSchema = new mongoose.Schema({
    movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Film', required: true },
    cinemaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cinema', required: true },
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
    startTime: { type: Date, required: true },
    price: { type: Number, required: true },
    format: { type: String, default: '2D' }, // 2D, 3D, IMAX
}, {
    timestamps: true
});

module.exports = mongoose.model('Showtime', ShowtimeSchema);