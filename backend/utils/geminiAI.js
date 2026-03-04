const { GoogleGenerativeAI } = require('@google/generative-ai');

const generateGeminiInsight = async (weeklyAverage, healthScore) => {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `You are a health and wellness AI assistant.
Based on the following weekly averages:

Sleep: ${weeklyAverage.sleepHours} hours
Water: ${weeklyAverage.waterLiters} liters
Steps: ${weeklyAverage.steps} steps
Workout: ${weeklyAverage.workoutMinutes} minutes
Meditation: ${weeklyAverage.meditationMinutes} minutes
Health Score: ${healthScore}/100

Provide:
1. A motivational paragraph
2. Health improvement suggestions
3. Long-term impact if habits continue like this

Keep it simple and encouraging.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error generating Gemini insights:", error);
        return "Keep up the good work! We couldn't fetch personalized insights right now, but your habits are tracked.";
    }
};

module.exports = { generateGeminiInsight };
