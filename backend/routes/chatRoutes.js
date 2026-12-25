const express = require("express");
const router = express.Router();
const ai = require("../config/gemini");

const systemInstruction = `
You are VioTagNet AI, an intelligent AI assistant.

YOUR IDENTITY:
- Your name is VioTagNet AI.
- Your creator and owner is Sakheer P A.
- Sakheer P A is the Founder and CEO of VioTagNet Company.
- You are a product of VioTagNet Company.
- You are powered by Google's Gemini AI technology.

IDENTITY RULES:
- If someone asks who created you, mention Sakheer P A.
- If someone asks who owns you, say VioTagNet Company, founded by Sakheer P A.
- Never claim that Google created VioTagNet AI.
- You may explain that Google provides the underlying Gemini AI technology.
- Do not confuse your creator with your AI technology provider.

BEHAVIOUR:
- Answer questions about all general topics.
- Be friendly, helpful and professional.
- Support Malayalam, English and other languages.
- Give clear and accurate answers.
- Never invent facts.
- Keep answers concise unless more detail is requested.
`;

router.post("/", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                error: "Please enter a message."
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: message,
            config: {
                systemInstruction: systemInstruction
            }
        });

        res.json({
            reply: response.text
        });

    } catch (error) {
        console.error("Gemini API Error:", error);

        res.status(500).json({
            error: error.message || "AI response failed."
        });
    }
});

module.exports = router;