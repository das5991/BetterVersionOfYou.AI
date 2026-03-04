const Habit = require('../models/Habit');
const DailyLog = require('../models/DailyLog');

/**
 * Calculates a health score based on habit completions for a given date range.
 * Basic rule: (total completed logs / total possible logs) * 100
 */
const calculateHealthScore = async (userId, startDate, endDate) => {
    try {
        const habits = await Habit.find({ userId, isActive: true });

        if (habits.length === 0) {
            return { score: 0, analysis: "No active habits found to evaluate." };
        }

        const start = new Date(startDate);
        const end = new Date(endDate);
        const daysDiff = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

        let totalExpectedLogs = 0;
        let totalCompletedLogs = 0;

        let habitAnalysis = [];

        // Analyze each habit
        for (let habit of habits) {
            // Calculate how many times this habit was expected in the range
            // E.g., if targetFrequency is 7 (daily), expected is 1 * daysDiff
            // If targetFrequency is 3 (3 times/week), expected is approx 3/7 * daysDiff
            let expectedForHabit = Math.ceil((habit.targetFrequency / 7) * daysDiff);
            totalExpectedLogs += expectedForHabit;

            const logs = await DailyLog.find({
                userId,
                habitId: habit._id,
                date: { $gte: start, $lte: end },
                completed: true
            });

            const completedCount = logs.length;
            totalCompletedLogs += completedCount;

            habitAnalysis.push({
                name: habit.name,
                targetFrequency: habit.targetFrequency,
                completed: completedCount,
                expected: expectedForHabit,
                status: completedCount >= expectedForHabit ? 'On Track' : 'Needs Improvement'
            });
        }

        const rawScore = totalExpectedLogs === 0 ? 0 : (totalCompletedLogs / totalExpectedLogs) * 100;
        const finalScore = Math.min(100, Math.round(rawScore)); // Cap at 100

        return {
            score: finalScore,
            analysis: habitAnalysis
        };

    } catch (error) {
        console.error("Error calculating health score:", error);
        throw error;
    }
};

module.exports = { calculateHealthScore };
