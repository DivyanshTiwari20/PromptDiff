
import { GoogleGenAI } from "@google/genai";

export interface PromptExecutionResult {
  text: string;
  tokens: number;
}

// Fixed: Strictly following @google/genai guidelines for API key and model usage.
export const testPrompt = async (
  promptContent: string, 
  userInput: string
): Promise<PromptExecutionResult> => {
  // Use process.env.API_KEY directly as required.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      // Use gemini-3-pro-preview for complex text tasks like prompt testing.
      model: "gemini-2.5-flash-lite",
      contents: `${promptContent}\n\nUser Input: ${userInput}`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    // Correctly accessing the .text property (not a method).
    const text = response.text || "No response received.";
    
    // Usage metadata is available on the GenerateContentResponse object.
    const totalTokens = (response as any).usageMetadata?.totalTokenCount || 0;

    return {
      text,
      tokens: totalTokens
    };
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate response from Gemini API.");
  }
};
