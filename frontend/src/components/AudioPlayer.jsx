"use client";

import { getAudioUrl } from "@/services/api";

export default function AudioPlayer({ audioUrl, isLoading }) {
  if (!audioUrl && !isLoading) return null;

  const fullUrl = audioUrl ? getAudioUrl(audioUrl) : null;

  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        🔊 Audio Player
      </h2>
      {isLoading && (
        <p className="text-gray-500 text-sm">Generating audio...</p>
      )}
      {fullUrl && !isLoading && (
        <div className="space-y-4">
          <audio controls className="w-full" src={fullUrl}>
            Your browser does not support the audio element.
          </audio>
          <a
            href={fullUrl}
            download
            className="inline-block bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            ⬇️ Download Audio
          </a>
        </div>
      )}
    </section>
  );
}
