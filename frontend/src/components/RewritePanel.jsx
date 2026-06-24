"use client";

import { useState } from "react";

const styles = [
  { key: "emotional", label: "😢 Emotional" },
  { key: "suspenseful", label: "😰 Suspenseful" },
  { key: "funny", label: "😂 Funny" },
  { key: "expand", label: "📖 Expand" },
  { key: "shorten", label: "✂️ Shorten" },
];

export default function RewritePanel({
  story,
  onRewrite,
  rewrittenStory,
  isLoading,
}) {
  const [selectedStyle, setSelectedStyle] = useState(null);

  if (!story) return null;

  function handleRewrite(style) {
    setSelectedStyle(style);
    onRewrite(story, style);
  }

  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        ✏️ Rewrite Story
      </h2>
      <div className="flex flex-wrap gap-2 mb-4">
        {styles.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => handleRewrite(key)}
            disabled={isLoading}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedStyle === key
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {label}
          </button>
        ))}
      </div>
      {isLoading && (
        <p className="text-gray-500 text-sm">Rewriting story...</p>
      )}
      {rewrittenStory && !isLoading && (
        <div className="bg-gray-50 rounded-lg p-5 text-gray-700 leading-relaxed whitespace-pre-wrap">
          {rewrittenStory}
        </div>
      )}
    </section>
  );
}
