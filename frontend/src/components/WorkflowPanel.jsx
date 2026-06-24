"use client";

import { useState } from "react";
import { generateAudiobook, getAudioUrl } from "@/services/api";

export default function WorkflowPanel() {
  const [isLoading, setIsLoading] = useState(false);
  const [idea, setIdea] = useState("");
  const [style, setStyle] = useState("emotional");
  const [language, setLanguage] = useState("english");
  const [result, setResult] = useState(null);
  const [currentStep, setCurrentStep] = useState("");
  const [error, setError] = useState("");

  const styles = ["emotional", "suspenseful", "funny", "expand", "shorten"];
  const languages = [
    { key: "english", label: "English" },
    { key: "hindi", label: "Hindi" },
    { key: "tamil", label: "Tamil" },
    { key: "german", label: "German" },
    { key: "french", label: "French" },
  ];

  async function handleGenerate() {
    if (!idea.trim()) return;

    setIsLoading(true);
    setError("");
    setResult(null);
    setCurrentStep("Generating story, rewriting, translating, and creating audio...");

    try {
      const data = await generateAudiobook(idea, "general", style, language);
      setResult(data);
      setCurrentStep("");
    } catch (err) {
      setError(err.message);
      setCurrentStep("");
    } finally {
      setIsLoading(false);
    }
  }

  const audioFullUrl = result?.audioUrl ? getAudioUrl(result.audioUrl) : null;

  return (
    <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-sm border border-blue-200 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        🎵 Generate Audiobook (One-Click)
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Enter an idea and click Generate. The system will automatically generate
        a story, rewrite it, translate it, and create audio.
      </p>

      <div className="space-y-4">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="A time traveler accidentally changes history..."
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
          disabled={isLoading}
        />

        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Style
            </label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-gray-800 bg-white text-sm"
              disabled={isLoading}
            >
              {styles.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-gray-800 bg-white text-sm"
              disabled={isLoading}
            >
              {languages.map(({ key, label }) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isLoading || !idea.trim()}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? "⏳ Generating Audiobook..." : "🎵 Generate Audiobook"}
        </button>
      </div>

      {currentStep && (
        <p className="mt-4 text-sm text-blue-600">{currentStep}</p>
      )}

      {error && (
        <p className="mt-4 text-sm text-red-600">Error: {error}</p>
      )}

      {result && (
        <div className="mt-6 space-y-4">
          <details className="bg-white rounded-lg border border-gray-200">
            <summary className="px-4 py-3 cursor-pointer text-sm font-medium text-gray-700">
              📖 Generated Story
            </summary>
            <div className="px-4 pb-4 text-sm text-gray-600 whitespace-pre-wrap">
              {result.story}
            </div>
          </details>

          <details className="bg-white rounded-lg border border-gray-200">
            <summary className="px-4 py-3 cursor-pointer text-sm font-medium text-gray-700">
              ✏️ Rewritten Story
            </summary>
            <div className="px-4 pb-4 text-sm text-gray-600 whitespace-pre-wrap">
              {result.rewrittenStory}
            </div>
          </details>

          <details className="bg-white rounded-lg border border-gray-200">
            <summary className="px-4 py-3 cursor-pointer text-sm font-medium text-gray-700">
              🌐 Translated Story
            </summary>
            <div className="px-4 pb-4 text-sm text-gray-600 whitespace-pre-wrap">
              {result.translatedStory}
            </div>
          </details>

          {audioFullUrl && (
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <p className="text-sm font-medium text-gray-700 mb-2">
                🔊 Generated Audio
              </p>
              <audio controls className="w-full mb-2" src={audioFullUrl}>
                Your browser does not support the audio element.
              </audio>
              <a
                href={audioFullUrl}
                download
                className="inline-block text-sm text-blue-600 hover:text-blue-800"
              >
                ⬇️ Download Audio
              </a>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
