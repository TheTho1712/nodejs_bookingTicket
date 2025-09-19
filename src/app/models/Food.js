const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    imageUrl: { type: String },
    price: { type: Number, required: true },
}, {
    timestamps: true
});

module.exports = mongoose.model('Food', FoodSchema);