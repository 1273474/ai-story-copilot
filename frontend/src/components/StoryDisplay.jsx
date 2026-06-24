"use client";

export default function StoryDisplay({ story }) {
  if (!story) return null;

  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        📖 Generated Story
      </h2>
      <div className="prose max-w-none">
        <div className="bg-gray-50 rounded-lg p-5 text-gray-700 leading-relaxed whitespace-pre-wrap">
          {story}
        </div>
      </div>
      <button
        onClick={() => navigator.clipboard.writeText(story)}
        className="mt-3 text-sm text-blue-600 hover:text-blue-800 transition-colors"
      >
        📋 Copy to clipboard
      </button>
    </section>
  );
}
