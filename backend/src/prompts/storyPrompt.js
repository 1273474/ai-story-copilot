// Story generation prompt builder
function buildStoryPrompt(idea, genre = "general") {
  return `You are a professional story writer.

Write a complete short story based on the following idea:

IDEA: ${idea}
GENRE: ${genre}

Requirements:
- The story should be 300-500 words
- Include a clear beginning, middle, and end
- Use vivid descriptions and engaging dialogue
- Make the story compelling and emotionally engaging
- Write in English

Return ONLY the story text. Do not include any titles, headings, or meta-commentary.`;
}

module.exports = { buildStoryPrompt };
