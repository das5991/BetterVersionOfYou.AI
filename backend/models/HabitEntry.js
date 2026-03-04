const mongoose = require('mongoose');

const habitEntrySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    sleepHours: { type: Number, required: true, default: 0 },
    waterLiters: { type: Number, required: true, default: 0 },
    steps: { type: Number, required: true, default: 0 },
    workoutMinutes: { type: Number, required: true, default: 0 },
    meditationMinutes: { type: Number, required: true, default: 0 }
}, { timestamps: true });

// Optional: ensure user can only have one entry per date
habitEntrySchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('HabitEntry', habitEntrySchema);
