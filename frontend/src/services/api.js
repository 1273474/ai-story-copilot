// API service – backend calls
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

async function apiCall(endpoint, body) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.error || "Something went wrong");
  }

  return data.data;
}

export async function generateStory(idea, genre) {
  return apiCall("/story/generate", { idea, genre });
}

export async function rewriteStory(story, style) {
  return apiCall("/rewrite", { story, style });
}

export async function translateText(text, targetLanguage) {
  return apiCall("/translate", { text, targetLanguage });
}

export async function synthesizeSpeech(text, language) {
  return apiCall("/tts", { text, language });
}

export async function generateAudiobook(idea, genre, style, language) {
  return apiCall("/workflow", { idea, genre, style, language });
}

export function getAudioUrl(audioPath) {
  const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";
  return `${base}${audioPath}`;
}
