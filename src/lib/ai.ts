import { GoogleGenAI } from "@google/genai";

export const roast = async (prompt: string) => {
    const geminiApiKey = process.env.GEMINI_API_KEY;
    if (!geminiApiKey) {
        throw new Error("Missing Gemini API key");
    }

    const ai = new GoogleGenAI({ apiKey: geminiApiKey });

    const res = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            thinkingConfig: {
                thinkingBudget: 2000
            }
        }
    });

    return res.text || "No response";
};
