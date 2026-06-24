// Rewrite Service – style-based rewriting
const { generateText } = require("./llmService");
const { buildRewritePrompt, getSupportedStyles } = require("../prompts/rewritePrompt");

async function rewriteStory(story, style) {
  const prompt = buildRewritePrompt(story, style);
  const rewrittenStory = await generateText(prompt, { temperature: 0.7 });
  return rewrittenStory;
}

module.exports = { rewriteStory, getSupportedStyles };
