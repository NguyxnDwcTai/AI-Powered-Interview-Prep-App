const { GoogleGenAI } = require("@google/genai");
const { conceptExplainPrompt, questionAnswerPrompt } = require("../utils/prompts");

const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

//@desc Generate interview questions and answers using AI
//@route POST /api/ai/generate-questions
//@access Private
const generateInterviewQuestions = async (req, res) => {
    try {
        const { role, experience, topicsToFocus, numberOfQuestions } = req.body;

        if (!role || !experience || !topicsToFocus || !numberOfQuestions) {
            return res.status(400).json({message: "Missing required fields"});
        }

        const prompt = questionAnswerPrompt(role, experience, topicsToFocus, numberOfQuestions);
        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
        });

        let rawText = result.text;

        //Clean it: Remove ```json and ```from begining and end
        rawText = rawText.replace(/```json\s*/, "").replace(/```$/, "").trim();

        //Now safe to parse
        const data = JSON.parse(rawText);

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({
            message: "Failed to generate questions",
            error: error.message,
        });
    }
};

//@desc Generate explains a interview question
//@route POST /api/ai/generate-explanation
//@access private
const generateConceptExplanation = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question) {
            return res.status(400).json({ message: "Question is required" });
        }

        const prompt = conceptExplainPrompt(question);
        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
        });

        let rawText = result.text;

        //Clean it: Remove ```json and ``` from beginning and end
        rawText = rawText.replace(/```json\s*/, "").replace(/```$/, "").trim();

        //Now safe to parse
        const data = JSON.parse(rawText);

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({
            message: "Failed to generate concept explanation",
            error: error.message,
        })
    }
};

module.exports = { generateInterviewQuestions, generateConceptExplanation };