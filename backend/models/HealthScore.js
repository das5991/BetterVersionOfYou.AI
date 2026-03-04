const mongoose = require('mongoose');

const healthScoreSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    weekStartDate: { type: Date, required: true },
    score: { type: Number, required: true }, // 0 to 100
    aiFeedback: { type: String }, // Storing generated suggestions
    calculatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HealthScore', healthScoreSchema);
