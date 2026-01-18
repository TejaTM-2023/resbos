import { GoogleGenAI } from "@google/genai";
import { SalesMetric, InventoryItem } from '../types';

const apiKey = process.env.API_KEY || 'dummy_key'; // In real app, must be env var
const ai = new GoogleGenAI({ apiKey });

// Helper to check if we are in a demo environment without a key
const isDemo = !process.env.API_KEY;

export const generateBusinessInsight = async (salesData: SalesMetric[]): Promise<string> => {
  if (isDemo) {
    return "Based on your sales data, weekends show a 120% spike in revenue. Consider increasing staff on Friday and Saturday evenings. 'Butter Chicken' remains your top seller, contributing to 18% of total revenue. Low stock alert: Paneer is below threshold.";
  }

  try {
    const dataString = JSON.stringify(salesData);
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a high-end restaurant consultant AI for RESBOS. Analyze this weekly sales data JSON: ${dataString}. 
      Provide a concise 3-sentence strategic insight focusing on revenue trends and staffing recommendations. Do not use markdown formatting.`,
    });
    return response.text || "No insights available at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI Insight service temporarily unavailable.";
  }
};

export const predictInventoryNeeds = async (inventory: InventoryItem[]): Promise<string> => {
   if (isDemo) {
    return "PREDICTION: Based on historical consumption, you will run out of Butter and Tomatoes by Thursday evening. Recommend reordering 5kg Butter and 20kg Tomatoes immediately.";
  }

  try {
     const dataString = JSON.stringify(inventory.filter(i => i.quantity < i.threshold * 2));
     const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze these inventory items that are running low: ${dataString}. Predict stock-outs based on typical restaurant usage and suggest a procurement action. Keep it brief and urgent.`,
    });
    return response.text || "Inventory prediction unavailable.";
  } catch (error) {
    return "AI Inventory prediction unavailable.";
  }
}

export const chatWithAssistant = async (history: string[], message: string): Promise<string> => {
   if (isDemo) {
    // specific responses for demo if needed, otherwise generic
    if (message.toLowerCase().includes('marketing')) return "I suggest running a 'Happy Hour' campaign on Wednesdays to boost your mid-week dip. Offer 20% off on Starters.";
    return `I can help you with that. As an AI Assistant, I can analyze your P&L, suggest menu changes, or draft marketing emails. (Demo Mode)`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `System: You are RESBOS AI, a smart restaurant operating system assistant. Keep answers professional, concise, and related to restaurant management.
      History: ${history.join('\n')}
      User: ${message}
      RESBOS AI:`,
    });
    return response.text || "I didn't catch that.";
  } catch (error) {
    return "I am having trouble connecting to the server.";
  }
}
