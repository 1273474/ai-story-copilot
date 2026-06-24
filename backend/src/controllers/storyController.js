// Story generation controller
const { generateText } = require("../services/llmService");
const { buildStoryPrompt } = require("../prompts/storyPrompt");

async function generateStory(req, res, next) {
  try {
    const { idea, genre } = req.body;

    if (!idea || idea.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: "Story idea is required",
      });
    }

    const prompt = buildStoryPrompt(idea, genre || "general");
    const story = await generateText(prompt);

    res.json({
      success: true,
      data: { story },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { generateStory };
