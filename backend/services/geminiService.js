const { GoogleGenAI } = require('@google/genai');

const generateHealthSuggestions = async (healthScoreData) => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const prompt = `
You are an expert health and wellness coach.
I am providing you with a user's health score data based on their daily habit tracking over the last week.
The overall health score is ${healthScoreData.score}/100.
Here is the detailed analysis of their habits:
${JSON.stringify(healthScoreData.analysis, null, 2)}

Please provide a short, encouraging, and actionable personalized wellness feedback in 2-3 short paragraphs.
Highlight what they are doing well and offer 1-2 specific suggestions for improvement.
`;

        // Note: Use 'gemini-2.5-flash' for latest version, or 'gemini-1.5-flash' if specified.
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error generating Gemini suggestions:", error);
        return "Keep up the good work! We couldn't fetch personalized suggestions right now, but your habits are tracked.";
    }
};

module.exports = { generateHealthSuggestions };
