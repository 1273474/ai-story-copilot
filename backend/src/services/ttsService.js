// TTS Service – Microsoft Edge TTS (free)
const { EdgeTTS } = require("edge-tts-universal");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const config = require("../config");

const AUDIO_DIR = path.join(__dirname, "../../audio");

if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

async function synthesizeSpeech(text, language = "english") {
  const voice = config.ttsVoices[language];

  if (!voice) {
    throw new Error(
      `Unsupported TTS language: ${language}. Supported: ${Object.keys(config.ttsVoices).join(", ")}`
    );
  }

  const tts = new EdgeTTS(text, voice);
  const result = await tts.synthesize();

  const arrayBuffer = await result.audio.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const fileName = `story-${uuidv4()}.mp3`;
  const filePath = path.join(AUDIO_DIR, fileName);
  fs.writeFileSync(filePath, buffer);

  return { filePath, fileName };
}

module.exports = { synthesizeSpeech };
