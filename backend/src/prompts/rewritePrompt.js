// Rewrite style prompt templates
const styleInstructions = {
  emotional:
    "Rewrite this story to be deeply emotional. Add inner thoughts, feelings, and moments that tug at the reader's heart. Use sensory details to create an emotional connection.",

  suspenseful:
    "Rewrite this story to be suspenseful and thrilling. Add tension, cliffhangers, and a sense of urgency. Make the reader feel anxious about what happens next.",

  funny:
    "Rewrite this story to be humorous and entertaining. Add witty dialogue, funny situations, and comedic timing. Make the reader laugh.",

  expand:
    "Expand this story with more detail. Add more descriptions, dialogue, backstory, and world-building. Make the story richer and more immersive. The expanded version should be roughly twice as long.",

  shorten:
    "Shorten this story to its essential elements. Keep the core plot, but remove unnecessary details. Make every sentence count. The shortened version should be roughly half the original length.",
};

function buildRewritePrompt(story, style) {
  const instruction = styleInstructions[style];

  if (!instruction) {
    throw new Error(
      `Unknown rewrite style: ${style}. Supported: ${Object.keys(styleInstructions).join(", ")}`
    );
  }

  return `You are a professional story editor.

${instruction}

ORIGINAL STORY:
${story}

Requirements:
- Maintain the same characters and core plot
- Keep the same setting and time period
- Return ONLY the rewritten story
- Do not include any commentary or explanations`;
}

function getSupportedStyles() {
  return Object.keys(styleInstructions);
}

module.exports = { buildRewritePrompt, getSupportedStyles };
