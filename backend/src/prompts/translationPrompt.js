// Translation prompt builder
function buildTranslationPrompt(text, targetLanguage) {
  return `You are a professional literary translator.

Translate the following story into ${targetLanguage}.

STORY:
${text}

Requirements:
- Preserve the emotional tone and literary style
- Use natural, fluent ${targetLanguage} (not literal word-by-word translation)
- Keep character names as they are (do not translate names)
- Maintain paragraph structure
- Return ONLY the translated text
- Do not include any commentary or the original text`;
}

module.exports = { buildTranslationPrompt };
