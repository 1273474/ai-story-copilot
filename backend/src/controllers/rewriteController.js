// Rewrite controller
const { rewriteStory, getSupportedStyles } = require("../services/rewriteService");

async function rewrite(req, res, next) {
  try {
    const { story, style } = req.body;

    if (!story || story.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: "Story text is required",
      });
    }

    if (!style) {
      return res.status(400).json({
        success: false,
        error: `Rewrite style is required. Supported styles: ${getSupportedStyles().join(", ")}`,
      });
    }

    const rewrittenStory = await rewriteStory(story, style);

    res.json({
      success: true,
      data: { rewrittenStory, style },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { rewrite };
