// TTS controller
const { synthesizeSpeech } = require("../services/ttsService");

async function synthesize(req, res, next) {
  try {
    const { text, language } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: "Text is required",
      });
    }

    const { filePath, fileName } = await synthesizeSpeech(
      text,
      language || "english"
    );

    res.json({
      success: true,
      data: { audioUrl: `/audio/${fileName}` },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { synthesize };
