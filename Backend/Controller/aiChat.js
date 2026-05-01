import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini with your key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateText = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: "Message is required" });
        }

        // Use 'gemini-2.5-flash' for the best free performance
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const result = await model.generateContent(message);
        const response = await result.response;
        const text = response.text();

        res.status(200).json({ 
            success: true, 
            data: text 
        });

    } catch (error) {
        console.error("Gemini API Error:", error);
        res.status(500).json({ 
            error: "Google AI Error", 
            message: error.message 
        });
    }
};