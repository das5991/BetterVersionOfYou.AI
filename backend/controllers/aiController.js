const { generateGeminiInsight } = require('../utils/geminiAI');

// @route   GET /api/ai/insight
// @desc    Generate generic insight without score, just a fun endpoint or fallback
exports.getAiInsight = async (req, res) => {
    try {
        // Here we just provide an empty mock if called directly, 
        // as the main logic is in /api/habit/weekly-summary
        const dummyAverage = {
            sleepHours: 0,
            waterLiters: 0,
            steps: 0,
            workoutMinutes: 0,
            meditationMinutes: 0
        };
        const insight = await generateGeminiInsight(dummyAverage, 0);
        res.json({ insight });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
