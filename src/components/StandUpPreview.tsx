import Link from "next/link";
import YouTubeEmbed from "./YouTubeEmbed";
import YouTubeShort from "./YouTubeShort";

const standupClips = [
  { id: "8A-GjL_9LPU", title: "Stand-Up Clip 1" },
  { id: "nS0WWFxKPqE", title: "Stand-Up Clip 2" },
  { id: "EmFKT2DPSxg", title: "Stand-Up Clip 3" },
];

export default function StandUpPreview() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

      {/* Subtle gradient accent */}
      <div
        className="absolute bottom-0 left-0 w-full h-1/2 opacity-20"
        style={{ background: "linear-gradient(to top, var(--color-primary), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <span
            className="inline-block text-sm font-bold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Watch Now
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            STAND-UP COMEDY
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Razor-sharp voice impressions and high-energy comedy. Watch clips from shows across Texas and beyond.
          </p>
        </div>

        {/* Featured Set - Full Width */}
        <div className="mb-16">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl opacity-50 blur-xl" style={{ backgroundColor: "var(--color-primary)" }} />
              <div className="relative">
                <YouTubeEmbed
                  videoId="8qUTUoEzCAY"
                  title="Michael Ridley - Featured Stand-Up Set"
                />
              </div>
            </div>
            <div className="text-center mt-6">
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-gray-300 text-sm font-medium">
                Featured Set - Mini Special
              </span>
            </div>
          </div>
        </div>

        {/* Quick Clips Grid */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white text-center mb-8">Quick Clips</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
            {standupClips.map((clip, index) => (
              <div
                key={clip.id}
                className="animate-scale-in opacity-0"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <YouTubeShort videoId={clip.id} title={clip.title} />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/standup"
            className="inline-flex items-center gap-3 px-10 py-4 font-bold text-black rounded-full transition-all hover:scale-105 btn-shine"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            Watch All Clips
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
