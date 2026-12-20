const mongoose = require('mongoose');

const Schema = mongoose.Schema;

// User Schema
const userSchema = new Schema({
    googleId: { type: String, unique: true, required: true },
    displayName: String,
    email: { type: String, unique: true, required: true },
}, { timestamps: true });


module.exports = mongoose.model('User', userSchema);