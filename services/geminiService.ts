
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { GEMINI_MODEL_NAME } from '../constants';

const API_KEY = import.meta.env.VITE_API_KEY;

if (!API_KEY) {
  console.error('API_KEY environment variable is not set. Gemini API calls will fail.');
}

export const getGeminiResponse = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    return 'Error: Gemini API key not configured.';
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL_NAME,
      contents: prompt,
      config: {
        maxOutputTokens: 200, // Limit response length for chatbot
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      },
    });
    const text = response.text;
    return text || 'No response from AI.';
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    if (error instanceof Error) {
      return `Error: ${error.message}. Please check your API key and network connection.`;
    }
    return 'An unknown error occurred while contacting the AI.';
  }
};
