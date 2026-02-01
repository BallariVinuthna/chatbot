
import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";
import { Message, Role } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';

class GeminiService {
  private ai: GoogleGenAI;
  private chatInstance: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  private initChat() {
    this.chatInstance = this.ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: "You are Pulse, a helpful, brilliant, and friendly AI assistant. You provide concise yet deep answers. You can write code, explain complex topics, and engage in friendly banter. Use Markdown for formatting.",
        temperature: 0.7,
        topP: 0.95,
      },
    });
  }

  async *streamChat(message: string): AsyncGenerator<string> {
    if (!this.chatInstance) {
      this.initChat();
    }

    try {
      const result = await this.chatInstance!.sendMessageStream({ message });
      for await (const chunk of result) {
        const response = chunk as GenerateContentResponse;
        const text = response.text;
        if (text) {
          yield text;
        }
      }
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      throw new Error(error.message || "Failed to communicate with AI");
    }
  }

  resetChat() {
    this.chatInstance = null;
  }
}

export const geminiService = new GeminiService();
