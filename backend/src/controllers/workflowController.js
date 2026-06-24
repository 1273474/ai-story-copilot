// Workflow controller – one-click audiobook
const { generateAudiobook } = require("../services/workflowService");

async function generateFullAudiobook(req, res, next) {
  try {
    const { idea, genre, style, language } = req.body;

    if (!idea || idea.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: "Story idea is required",
      });
    }

    const results = await generateAudiobook({ idea, genre, style, language });

    res.json({
      success: true,
      data: {
        story: results.story,
        rewrittenStory: results.rewrittenStory,
        translatedStory: results.translatedStory,
        audioUrl: `/audio/${results.audioFileName}`,
      },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { generateFullAudiobook };
