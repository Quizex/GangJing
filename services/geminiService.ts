
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateRebuttal(userTruth: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userTruth,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.9,
          topP: 0.95,
        },
      });

      return response.text || "我甚至懒得反驳这种毫无逻辑的废话。";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "由于你的谬论太离谱，连我的服务器都产生了逻辑冲突（API调用失败）。";
    }
  }
}

export const geminiService = new GeminiService();
