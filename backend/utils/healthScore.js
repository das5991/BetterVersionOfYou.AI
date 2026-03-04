const HabitEntry = require('../models/HabitEntry');

const calculateHealthScore = async (userId, startDate, endDate) => {
    // 1. Calculate weekly averages
    const entries = await HabitEntry.find({
        userId,
        date: { $gte: new Date(startDate), $lte: new Date(endDate) }
    });

    const daysCount = entries.length;

    let totals = {
        sleepHours: 0,
        waterLiters: 0,
        steps: 0,
        workoutMinutes: 0,
        meditationMinutes: 0
    };

    entries.forEach(entry => {
        totals.sleepHours += entry.sleepHours || 0;
        totals.waterLiters += entry.waterLiters || 0;
        totals.steps += entry.steps || 0;
        totals.workoutMinutes += entry.workoutMinutes || 0;
        totals.meditationMinutes += entry.meditationMinutes || 0;
    });

    let weeklyAverage = {
        sleepHours: daysCount ? Number((totals.sleepHours / daysCount).toFixed(1)) : 0,
        waterLiters: daysCount ? Number((totals.waterLiters / daysCount).toFixed(1)) : 0,
        steps: daysCount ? Math.round(totals.steps / daysCount) : 0,
        workoutMinutes: daysCount ? Math.round(totals.workoutMinutes / daysCount) : 0,
        meditationMinutes: daysCount ? Math.round(totals.meditationMinutes / daysCount) : 0
    };

    // 2. Start healthScore = 100
    let healthScore = 100;
    let warnings = [];

    // Deduct
    // - 20 points if sleep < 6
    if (weeklyAverage.sleepHours < 6) {
        healthScore -= 20;
        warnings.push("Average sleep is less than 6 hours.");
    }
    // - 20 points if water < 2
    if (weeklyAverage.waterLiters < 2) {
        healthScore -= 20;
        warnings.push("Average water intake is less than 2 liters.");
    }
    // - 20 points if steps < 5000
    if (weeklyAverage.steps < 5000) {
        healthScore -= 20;
        warnings.push("Average steps are less than 5000.");
    }
    // - 20 points if workoutMinutes average = 0
    if (weeklyAverage.workoutMinutes === 0) {
        healthScore -= 20;
        warnings.push("No workout recorded on average.");
    }
    // - 20 points if meditationMinutes average = 0
    if (weeklyAverage.meditationMinutes === 0) {
        healthScore -= 20;
        warnings.push("No meditation recorded on average.");
    }

    // Minimum score = 0
    healthScore = Math.max(0, healthScore);

    // Return
    return {
        weeklyAverage,
        healthScore,
        warnings
    };
};

module.exports = { calculateHealthScore };
