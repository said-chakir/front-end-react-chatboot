import { GoogleGenAI, Chat, Content } from "@google/genai";
import { Message, Role } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Maps our internal Message type to the Gemini SDK Content type format
 * for history initialization.
 */
const mapMessagesToHistory = (messages: Message[]): Content[] => {
  return messages.map((msg) => ({
    role: msg.role === Role.USER ? 'user' : 'model',
    parts: [{ text: msg.text }],
  }));
};

/**
 * Sends a message to Gemini and returns a stream.
 * We recreate the chat session with history on each send to ensure statelessness
 * regarding the service instance, relying on React state as the source of truth.
 */
export const streamGeminiResponse = async (
  currentHistory: Message[],
  newMessage: string
) => {
  try {
    const history = mapMessagesToHistory(currentHistory);

    const chat: Chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      history: history,
      config: {
        systemInstruction: "Tu es un assistant virtuel utile, amical et concis. Tu réponds en français.",
      },
    });

    const result = await chat.sendMessageStream({ message: newMessage });
    return result;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
};