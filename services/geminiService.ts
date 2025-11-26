
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Initialize only if key exists to prevent immediate crash on load, handle gracefully in calls
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const refineInstructions = async (userInput: string, serviceType: string): Promise<string> => {
  if (!ai) {
    console.warn("Gemini API Key missing");
    return "Please ensure the image is high resolution and focuses on the subject.";
  }

  try {
    const model = ai.models;
    const prompt = `
      You are an expert photo editor assistant. 
      The user wants to edit a photo for the service type: "${serviceType}".
      The user's raw instruction is: "${userInput}".
      
      Rewrite this instruction to be professional, technical, and clear for a human photo editor. 
      Keep it concise (under 30 words). 
      Focus on lighting, composition, color grading, or specific retouching terms if applicable.
      Do not add conversational filler.
    `;

    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error refining instructions:", error);
    return userInput; // Fallback to original
  }
};

export const getSmartAssistantResponse = async (question: string): Promise<string> => {
    if (!ai) return "I'm sorry, I'm currently offline. Please contact human support.";

    try {
        const model = ai.models;
        const prompt = `
            You are 'Lakshmi AI', a helpful support assistant for the 'Lakshmi Graphics' photo enhancement website.
            We connect users to local hubs for photo editing.
            User Question: "${question}"
            
            Provide a short, friendly, and helpful answer (max 2 sentences).
            Mention our "Satisfaction Guarantee" if they ask about quality issues.
            Mention "Track Order" page if they ask about status.
        `;

        const response = await model.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text.trim();
    } catch (error) {
        return "I couldn't process that. Please check our FAQ page.";
    }
}