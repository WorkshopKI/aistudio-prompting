
import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available. In a real-world app, you would handle this more robustly.
const apiKey = process.env.API_KEY;
if (!apiKey) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey });

export async function generateContentWithGemini(prompt: string, useWebSearch: boolean) {
  try {
    const requestConfig = {
      model: "gemini-2.5-flash",
      contents: prompt,
      ...(useWebSearch && { config: { tools: [{ googleSearch: {} }] } }),
    };

    const response = await ai.models.generateContent(requestConfig);

    const text = response.text;
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const sources = groundingMetadata?.groundingChunks || [];

    return { text, sources };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Fehler bei der Kommunikation mit der Gemini API: ${error.message}`);
    }
    throw new Error("Ein unbekannter Fehler ist bei der Kommunikation mit der Gemini API aufgetreten.");
  }
}
