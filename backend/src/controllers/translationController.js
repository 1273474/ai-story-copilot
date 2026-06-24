// Translation controller
const { translateText, getSupportedLanguages } = require("../services/translationService");

async function translate(req, res, next) {
  try {
    const { text, targetLanguage } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: "Text is required",
      });
    }

    if (!targetLanguage) {
      return res.status(400).json({
        success: false,
        error: `Target language is required. Supported: ${Object.keys(getSupportedLanguages()).join(", ")}`,
      });
    }

    const translatedText = await translateText(text, targetLanguage);

    res.json({
      success: true,
      data: { translatedText, targetLanguage },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { translate };
