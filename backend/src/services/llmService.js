// LLM Service – Gemini API wrapper
const { GoogleGenAI } = require("@google/genai");
const config = require("../config");

const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });

async function generateText(prompt, options = {}) {
  const response = await ai.models.generateContent({
    model: config.geminiModel,
    contents: prompt,
    config: {
      temperature: options.temperature ?? 0.8,
      maxOutputTokens: options.maxTokens ?? 4096,
    },
  });

  const text = response.text;

  if (!text) {
    throw new Error("LLM returned an empty response");
  }

  return text.trim();
}

module.exports = { generateText };
