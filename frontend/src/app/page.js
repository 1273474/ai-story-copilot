"use client";

import { useState } from "react";
import StoryInput from "@/components/StoryInput";
import StoryDisplay from "@/components/StoryDisplay";
import RewritePanel from "@/components/RewritePanel";
import TranslationPanel from "@/components/TranslationPanel";
import AudioPlayer from "@/components/AudioPlayer";
import WorkflowPanel from "@/components/WorkflowPanel";
import {
  generateStory,
  rewriteStory,
  translateText,
  synthesizeSpeech,
} from "@/services/api";

export default function Home() {
  // State for each step of the pipeline
  const [story, setStory] = useState("");
  const [rewrittenStory, setRewrittenStory] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [audioUrl, setAudioUrl] = useState("");

  // Loading states
  const [loadingStory, setLoadingStory] = useState(false);
  const [loadingRewrite, setLoadingRewrite] = useState(false);
  const [loadingTranslation, setLoadingTranslation] = useState(false);
  const [loadingTTS, setLoadingTTS] = useState(false);

  // Error state
  const [error, setError] = useState("");

  async function handleGenerateStory(idea, genre) {
    setLoadingStory(true);
    setError("");
    // Reset downstream steps
    setRewrittenStory("");
    setTranslatedText("");
    setAudioUrl("");
    try {
      const data = await generateStory(idea, genre);
      setStory(data.story);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingStory(false);
    }
  }

  async function handleRewrite(storyText, style) {
    setLoadingRewrite(true);
    setError("");
    setTranslatedText("");
    setAudioUrl("");
    try {
      const data = await rewriteStory(storyText, style);
      setRewrittenStory(data.rewrittenStory);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingRewrite(false);
    }
  }

  async function handleTranslate(text, targetLanguage) {
    setLoadingTranslation(true);
    setError("");
    setAudioUrl("");
    try {
      const data = await translateText(text, targetLanguage);
      setTranslatedText(data.translatedText);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingTranslation(false);
    }
  }

  async function handleTTS() {
    const textForTTS = translatedText || rewrittenStory || story;
    if (!textForTTS) return;

    setLoadingTTS(true);
    setError("");
    try {
      const data = await synthesizeSpeech(textForTTS, "english");
      setAudioUrl(data.audioUrl);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingTTS(false);
    }
  }

  // Determine which text to use for translation (prefer rewritten, fallback to original)
  const textForTranslation = rewrittenStory || story;
  // Show TTS button if we have any text ready
  const textReady = translatedText || rewrittenStory || story;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            ✍️ Author Copilot
          </h1>
          <p className="text-gray-500 mt-2">
            AI Powered Multilingual Audiobook Generator
          </p>
        </header>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Step-by-step sections */}
        <div className="space-y-6">
          {/* Step 1: Story Input */}
          <StoryInput
            onStoryGenerated={handleGenerateStory}
            isLoading={loadingStory}
          />

          {/* Step 2: Generated Story */}
          <StoryDisplay story={story} />

          {/* Step 3: Rewrite */}
          <RewritePanel
            story={story}
            onRewrite={handleRewrite}
            rewrittenStory={rewrittenStory}
            isLoading={loadingRewrite}
          />

          {/* Step 4: Translation */}
          <TranslationPanel
            text={textForTranslation}
            onTranslate={handleTranslate}
            translatedText={translatedText}
            isLoading={loadingTranslation}
          />

          {/* Step 5: Text-to-Speech */}
          {textReady && (
            <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                🔊 Convert to Speech
              </h2>
              <button
                onClick={handleTTS}
                disabled={loadingTTS}
                className="bg-purple-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {loadingTTS ? "Generating audio..." : "Generate Audio"}
              </button>
            </section>
          )}

          {/* Step 6: Audio Player */}
          <AudioPlayer audioUrl={audioUrl} isLoading={loadingTTS} />

          {/* Divider */}
          {story && (
            <div className="border-t border-gray-200 pt-6">
              <WorkflowPanel />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
