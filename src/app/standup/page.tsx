import { Metadata } from "next";
import Link from "next/link";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoGrid from "@/components/VideoGrid";

export const metadata: Metadata = {
  title: "Stand-Up Comedy",
  description:
    "Watch Michael Ridley's stand-up comedy clips and featured sets. Razor-sharp voice impressions and high-energy comedy.",
};

const standupShorts = [
  { id: "8A-GjL_9LPU", title: "Stand-Up Clip" },
  { id: "nS0WWFxKPqE", title: "Stand-Up Clip" },
  { id: "EmFKT2DPSxg", title: "Stand-Up Clip" },
];

export default function StandUpPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/30 to-black" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 blur-3xl"
          style={{ background: "radial-gradient(ellipse, var(--color-primary), transparent)" }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span
              className="inline-block text-sm font-bold uppercase tracking-widest mb-4 animate-fade-in"
              style={{ color: "var(--color-primary)" }}
            >
              Watch Live Comedy
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up">
              STAND-UP COMEDY
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto animate-fade-in opacity-0 stagger-2">
              Razor-sharp voice impressions and high-energy performances from stages across Texas and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Set Section */}
      <section className="py-16 relative">
        <div className="absolute inset-0 bg-black" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8">
            <span
              className="inline-block px-6 py-2 rounded-full font-bold text-black mb-4"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              FEATURED SET
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Mini Special
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              A full featured set showcasing the best of Michael Ridley&apos;s stand-up comedy.
            </p>
          </div>

          {/* Featured Video with Glow Effect */}
          <div className="relative">
            <div
              className="absolute -inset-4 md:-inset-8 rounded-3xl opacity-40 blur-2xl"
              style={{ backgroundColor: "var(--color-primary)" }}
            />
            <div className="relative">
              <YouTubeEmbed
                videoId="8qUTUoEzCAY"
                title="Michael Ridley - Featured Stand-Up Set (Mini Special)"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" />

      {/* Stand-Up Clips Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <VideoGrid
            videos={standupShorts}
            title="Quick Clips"
            description="Bite-sized comedy moments from recent shows"
            initialCount={6}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%)",
          }}
        />
        <div className="absolute inset-0 noise-overlay" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Want to See More?
          </h2>
          <p className="text-black/70 text-xl mb-8 max-w-xl mx-auto">
            Catch Michael live at a show near you. Nothing beats the real thing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tour"
              className="px-10 py-4 font-bold text-white bg-black rounded-full transition-all hover:scale-105"
            >
              See Tour Dates
            </Link>
            <a
              href="https://youtube.com/@MichaelRidleyComedy"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 font-bold text-black bg-white rounded-full transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Subscribe on YouTube
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
