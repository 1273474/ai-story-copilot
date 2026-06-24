"use client";

import { useState } from "react";

const languages = [
  { key: "english", label: "🇬🇧 English" },
  { key: "hindi", label: "🇮🇳 Hindi" },
  { key: "tamil", label: "🇮🇳 Tamil" },
  { key: "german", label: "🇩🇪 German" },
  { key: "french", label: "🇫🇷 French" },
];

export default function TranslationPanel({
  text,
  onTranslate,
  translatedText,
  isLoading,
}) {
  const [selectedLanguage, setSelectedLanguage] = useState("");

  if (!text) return null;

  function handleTranslate(langKey) {
    setSelectedLanguage(langKey);
    onTranslate(text, langKey);
  }

  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        🌐 Translate Story
      </h2>
      <div className="flex flex-wrap gap-2 mb-4">
        {languages.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => handleTranslate(key)}
            disabled={isLoading}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedLanguage === key
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {label}
          </button>
        ))}
      </div>
      {isLoading && (
        <p className="text-gray-500 text-sm">Translating...</p>
      )}
      {translatedText && !isLoading && (
        <div className="bg-gray-50 rounded-lg p-5 text-gray-700 leading-relaxed whitespace-pre-wrap">
          {translatedText}
        </div>
      )}
    </section>
  );
}
