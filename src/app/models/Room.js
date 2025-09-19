const mongoose = require('mongoose');

const RoomSchema = new mongoose.Schema({
    name: { type: String, required: true }, // Phòng 1, Phòng 2
    cinemaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cinema', required: true },
    seatLayout: [[String]], // Ma trận ghế: [["A1", "A2"], ["B1", "B2", "B3"]]
}, {
    timestamps: true
});

module.exports = mongoose.model('Room', RoomSchema);