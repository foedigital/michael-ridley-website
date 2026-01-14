interface YouTubeShortProps {
  videoId: string;
  title?: string;
  className?: string;
}

export default function YouTubeShort({ videoId, title = "YouTube Short", className = "" }: YouTubeShortProps) {
  return (
    <div className={`shorts-container rounded-xl overflow-hidden glow-border ${className}`}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
