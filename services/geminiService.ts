import { GoogleGenAI } from "@google/genai";

// Fix: Initialize with fallback to prevent crash during module evaluation
const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const analyzeInventory = async (itemsList: string, from: string, to: string): Promise<string> => {
  // Check if key is present before making the call
  if (!apiKey) {
    console.warn("API Key missing. Please configure API_KEY in Netlify environment variables.");
    return "AI analysis unavailable (API configuration missing).";
  }

  try {
    const prompt = `
      You are an expert moving consultant for "Home Town Packer and Movers".
      Analyze the following moving details:
      
      From: ${from}
      To: ${to}
      Items Inventory: ${itemsList}

      Please provide a concise analysis including:
      1. Estimated truck size needed (e.g., Small Pickup, 14ft Truck, Large Container).
      2. Estimated packing complexity (Low, Medium, High) with a brief reason.
      3. A very rough estimated price range in INR (Indian Rupees) assuming standard inter-city or intra-city rates.
      4. Any special handling warnings (e.g., for glass, electronics).

      Keep the tone professional and helpful for the admin. Max 150 words.
    `;

    // Fix: Use correct method ai.models.generateContent
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return "Failed to analyze inventory. Please try again later.";
  }
};