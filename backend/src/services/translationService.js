// Translation Service – LLM-based translation
const { generateText } = require("./llmService");
const { buildTranslationPrompt } = require("../prompts/translationPrompt");
const config = require("../config");

async function translateText(text, targetLanguage) {
  const languageName = config.supportedLanguages[targetLanguage];

  if (!languageName) {
    throw new Error(
      `Unsupported language: ${targetLanguage}. Supported: ${Object.keys(config.supportedLanguages).join(", ")}`
    );
  }

  if (targetLanguage === "english") {
    return text;
  }

  const prompt = buildTranslationPrompt(text, languageName);
  const translatedText = await generateText(prompt, { temperature: 0.3 });
  return translatedText;
}

function getSupportedLanguages() {
  return config.supportedLanguages;
}

module.exports = { translateText, getSupportedLanguages };
