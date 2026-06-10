const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true, // Email must be unique
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  }
}, { timestamps: true }); // Automatically adds date od account creation

module.exports = mongoose.model('User', userSchema);