const HabitEntry = require('../models/HabitEntry');
const { calculateHealthScore } = require('../utils/healthScore');
const { generateGeminiInsight } = require('../utils/geminiAI');

// @route   POST /api/habit/add
// @desc    Add a habit entry for a date
exports.addHabitEntry = async (req, res) => {
    try {
        const ObjectToInsert = { ...req.body, userId: req.user.id };
        const { date } = req.body;

        // Check if an entry for this date already exists
        let entry = await HabitEntry.findOne({ userId: req.user.id, date });

        if (entry) {
            // Update
            entry = await HabitEntry.findOneAndUpdate(
                { userId: req.user.id, date },
                { $set: ObjectToInsert },
                { new: true }
            );
        } else {
            // Create
            entry = new HabitEntry(ObjectToInsert);
            await entry.save();
        }

        res.json(entry);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   GET /api/habit/all
// @desc    Get all habit entries for user
exports.getAllHabitEntries = async (req, res) => {
    try {
        const entries = await HabitEntry.find({ userId: req.user.id }).sort({ date: -1 });
        res.json(entries);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   GET /api/habit/weekly-summary
// @desc    Weekly summary
exports.getWeeklySummary = async (req, res) => {
    try {
        const today = new Date();
        const lastWeek = new Date();
        lastWeek.setDate(lastWeek.getDate() - 6);

        // Calculate score
        const { weeklyAverage, healthScore, warnings } = await calculateHealthScore(
            req.user.id,
            lastWeek,
            today
        );

        // Generate AI Insight
        const geminiInsight = await generateGeminiInsight(weeklyAverage, healthScore);

        res.json({
            weeklyAverage,
            healthScore,
            warnings,
            geminiInsight
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
