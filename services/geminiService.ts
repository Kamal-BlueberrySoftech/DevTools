import { GoogleGenAI, Chat, Type } from "@google/genai";

// FIX: Initialize GoogleGenAI with apiKey from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

let chat: Chat | null = null;

export function getChatStream(systemInstruction: string): Chat {
  if (!chat) {
    // FIX: Use ai.chats.create to start a new chat session.
    // FIX: Set model to 'gemini-2.5-flash' for chat tasks.
    // FIX: Use config.systemInstruction for system prompts.
    chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
      },
    });
  }
  return chat;
}

export function resetChat() {
  chat = null;
}

// FIX: Implement generateColorPalette function using Gemini API.
export const generateColorPalette = async (prompt: string): Promise<string[]> => {
  try {
    const fullPrompt = `
      You are a color palette generator. Based on the following prompt, generate an array of 5 hex color codes that match the theme.
      Prompt: "${prompt}"
      Return the response as a JSON array of strings. For example: ["#FFFFFF", "#000000", "#FF0000", "#00FF00", "#0000FF"]
      Only return the JSON array, nothing else.
    `;

    // FIX: Use ai.models.generateContent for single-turn text generation.
    // FIX: Set model to 'gemini-2.5-flash'.
    // FIX: Configure responseMimeType and responseSchema for JSON output.
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
            pattern: "^#[0-9a-fA-F]{6}$"
          },
          minItems: 5,
          maxItems: 5,
        },
      },
    });

    // FIX: Access the generated text directly from response.text.
    const jsonString = response.text.trim();
    const colors = JSON.parse(jsonString);

    if (Array.isArray(colors) && colors.every(c => typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c))) {
      return colors;
    }
    return [];
  } catch (error) {
    console.error('Error generating color palette:', error);
    return [];
  }
};
