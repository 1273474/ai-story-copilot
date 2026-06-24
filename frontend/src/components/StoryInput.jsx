"use client";

import { useState } from "react";

export default function StoryInput({ onStoryGenerated, isLoading }) {
  const [idea, setIdea] = useState("");
  const [genre, setGenre] = useState("general");

  const genres = [
    "general",
    "romance",
    "thriller",
    "sci-fi",
    "fantasy",
    "horror",
    "comedy",
    "drama",
  ];

  function handleSubmit(e) {
    e.preventDefault();
    if (!idea.trim()) return;
    onStoryGenerated(idea, genre);
  }

  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        📝 Story Input
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="story-idea"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Your Story Idea
          </label>
          <textarea
            id="story-idea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="A lonely astronaut discovers a garden growing on Mars..."
            rows={4}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
            disabled={isLoading}
          />
        </div>
        <div>
          <label
            htmlFor="genre"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Genre
          </label>
          <select
            id="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-white"
            disabled={isLoading}
          >
            {genres.map((g) => (
              <option key={g} value={g}>
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          disabled={isLoading || !idea.trim()}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? "Generating..." : "Generate Story"}
        </button>
      </form>
    </section>
  );
}
