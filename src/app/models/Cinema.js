const mongoose = require('mongoose');

const CinemaSchema = new mongoose.Schema({
    name: { type: String },
    address: { type: String },
    phone: { type: String },

}, {
    timestamps: true
});

module.exports = mongoose.model('Cinema', CinemaSchema);