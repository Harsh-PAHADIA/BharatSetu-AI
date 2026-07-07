import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.error("Gemini API key missing");
}

const ai = new GoogleGenAI({
  apiKey: apiKey
});

export async function generateAIResponse(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt
    });

    return response.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI service temporarily unavailable. Please retry.";
  }
}
