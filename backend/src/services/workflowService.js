// Workflow Service – full pipeline orchestrator
const { generateText } = require("./llmService");
const { buildStoryPrompt } = require("../prompts/storyPrompt");
const { rewriteStory } = require("./rewriteService");
const { translateText } = require("./translationService");
const { synthesizeSpeech } = require("./ttsService");

async function generateAudiobook({ idea, genre, style, language }) {
  const results = {};

  // Step 1: Generate story
  const storyPrompt = buildStoryPrompt(idea, genre || "general");
  results.story = await generateText(storyPrompt);

  // Step 2: Rewrite in chosen style
  results.rewrittenStory = await rewriteStory(
    results.story,
    style || "emotional"
  );

  // Step 3: Translate
  results.translatedStory = await translateText(
    results.rewrittenStory,
    language || "english"
  );

  // Step 4: Convert to speech
  const { fileName } = await synthesizeSpeech(
    results.translatedStory,
    language || "english"
  );
  results.audioFileName = fileName;

  return results;
}

module.exports = { generateAudiobook };
