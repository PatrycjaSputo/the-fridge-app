const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true // Każde jedzenie musi należeć do konkretnego użytkownika!
  },
  name: { type: String, required: true }, // for example "Apples"
  category: { type: String, required: true }, // for example "Fruits"
  amount: { type: Number, required: true, default: 0 }, // for example 1
  unit: { type: String, required: true } // for example "kg", "ml"
}, { timestamps: true });

module.exports = mongoose.model('FoodItem', foodItemSchema);