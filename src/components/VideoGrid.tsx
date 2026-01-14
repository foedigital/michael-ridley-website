"use client";

import { useState } from "react";
import YouTubeShort from "./YouTubeShort";

interface Video {
  id: string;
  title: string;
}

interface VideoGridProps {
  videos: Video[];
  title?: string;
  description?: string;
  initialCount?: number;
}

export default function VideoGrid({ videos, title, description, initialCount = 4 }: VideoGridProps) {
  const [showAll, setShowAll] = useState(false);
  const displayedVideos = showAll ? videos : videos.slice(0, initialCount);

  return (
    <div>
      {title && (
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{title}</h3>
          {description && <p className="text-gray-400">{description}</p>}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {displayedVideos.map((video, index) => (
          <div
            key={video.id}
            className="animate-scale-in opacity-0"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <YouTubeShort videoId={video.id} title={video.title} />
            <p className="text-sm text-gray-400 mt-2 text-center line-clamp-2">{video.title}</p>
          </div>
        ))}
      </div>

      {videos.length > initialCount && (
        <div className="text-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-3 font-bold text-black rounded-full transition-all hover:scale-105 btn-shine"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            {showAll ? "Show Less" : `Show All ${videos.length} Clips`}
          </button>
        </div>
      )}
    </div>
  );
}
