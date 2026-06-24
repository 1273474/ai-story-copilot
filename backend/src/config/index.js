const dotenv = require("dotenv");
dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  geminiApiKey: process.env.GEMINI_API_KEY,
  geminiModel: "gemini-2.5-flash",

  supportedLanguages: {
    english: "English",
    hindi: "Hindi",
    tamil: "Tamil",
    german: "German",
    french: "French",
  },

  // Edge TTS voice names per language
  ttsVoices: {
    english: "en-US-AriaNeural",
    hindi: "hi-IN-SwaraNeural",
    tamil: "ta-IN-PallaviNeural",
    german: "de-DE-KatjaNeural",
    french: "fr-FR-DeniseNeural",
  },
};

if (!config.geminiApiKey) {
  console.error("ERROR: GEMINI_API_KEY is not set in .env file");
  process.exit(1);
}

module.exports = config;
