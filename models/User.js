const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

	name: { type: String, required: true },

	email: { type: String, unique: true, required: true },

	password: { type: String, required: true },

	weight: Number,

	height: Number,

	goal: { type: String, enum: ['Weight Loss', 'Muscle Gain', 'Maintenance'] }

});


module.exports = mongoose.model('User', userSchema);