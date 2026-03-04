const mongoose = require('mongoose');

const dailyLogSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    habitId: { type: mongoose.Schema.Types.ObjectId, ref: 'Habit', required: true },
    date: { type: Date, required: true }, // Store the date (e.g., without time, or start of day)
    completed: { type: Boolean, default: false },
    notes: { type: String },
    loggedAt: { type: Date, default: Date.now }
});

// Ensure a user can only log a habit once per day
dailyLogSchema.index({ userId: 1, habitId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('DailyLog', dailyLogSchema);
