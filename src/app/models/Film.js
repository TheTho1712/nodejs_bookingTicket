const mongoose = require('mongoose');

const FilmSchema = new mongoose.Schema({
    title: { type: String, required: true },
    poster: { type: String, required: true },
    backdrop: { type: String, required: true },
    trailer: { type: String, required: true },
    duration: { type: Number, required: true },
    description: { type: String, required: true },
    releaseDate: { type: Date, required: true },
    nation: { type: String, required: true },
    genre: [{ type: String }],
    age: { type: String},
    director: [{ type: String, }],
    cast: [{ type: String }],
    rating: { type: Number, min: 0, max: 10 },
    status: { type: String, enum: ['Now Showing', 'Coming Soon', 'IMAX'], required: true },
    deleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
}, {
    timestamps: true
});

module.exports = mongoose.model('Film', FilmSchema);