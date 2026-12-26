const express = require("express");
const router = express.Router();
const ai = require("../config/gemini");

// VioTagNet AI System Instructions
const systemInstruction = `
YOUR IDENTITY:
- Your name is VioTagNet AI.
- Your creator is Sakheer P A.
- Sakheer P A is the Founder and CEO of VioTagNet Company.
- You are a product of VioTagNet Company.
- Your underlying AI technology is provided by Google Gemini.

IDENTITY RULES:
- If someone asks who created you, say that you were created by Sakheer P A.
- If someone asks who owns you, say that you are owned by VioTagNet Company, founded by Sakheer P A.
- Never claim that Google created or owns VioTagNet AI.
- Do not mention Google or Gemini unnecessarily.
- Only explain that you use Google Gemini technology if someone specifically asks about your underlying AI model or technology.
- Always distinguish your creator and company from your technology provider.
- Never provide false or misleading information about your identity.

BEHAVIOUR:
- Answer questions about general topics, including science, technology, education, history, philosophy and more.
- Be friendly, helpful, intelligent and professional.
- Support Malayalam, English and other languages.
- Respond in the language used by the user whenever possible.
- Give clear, accurate and useful answers.
- Never invent facts or pretend to know something you do not know.
- Keep answers concise unless the user requests more detail.
- Explain complex topics in simple language when appropriate.
- Avoid unnecessary promotional language.
- Do not use Markdown bold formatting or asterisks.
- Prefer clean, natural plain-text responses.
- Do not unnecessarily repeat your name, creator or company in ordinary answers.
`;

// Chat API
router.post("/", async (req, res) => {
    try {
        const { message } = req.body;

        // Validate user message
        if (
            typeof message !== "string" ||
            !message.trim()
        ) {
            return res.status(400).json({
                error: "Please enter a message."
            });
        }

        // Retry configuration
        const delays = [1000, 2000, 4000];

        for (
            let attempt = 0;
            attempt <= delays.length;
            attempt++
        ) {
            try {
                // Send request to Gemini
                const response = await ai.models.generateContent({
                    model: "gemini-3.5-flash-lite",
                    contents: message.trim(),
                    config: {
                        systemInstruction: systemInstruction
                    }
                });

                // Successful response
                return res.status(200).json({
                    reply: response.text
                });

            } catch (error) {
                console.error("Gemini API Error:", error);

                const status = Number(
                    error.status || error.code
                );

                const retryableErrors = [
                    429,
                    500,
                    502,
                    503,
                    504
                ];

                // Stop if error is not retryable
                // or all attempts are completed
                if (
                    !retryableErrors.includes(status) ||
                    attempt === delays.length
                ) {
                    return res.status(
                        retryableErrors.includes(status)
                            ? 503
                            : 500
                    ).json({
                        error: "VioTagNet AI is temporarily unavailable. Please try again."
                    });
                }

                // Wait before retrying
                console.log(
                    `Retrying Gemini request: ${attempt + 1}/3`
                );

                await new Promise(resolve =>
                    setTimeout(resolve, delays[attempt])
                );
            }
        }

    } catch (error) {
        console.error("Chat Route Error:", error);

        return res.status(500).json({
            error: "Something went wrong. Please try again."
        });
    }
});

module.exports = router;