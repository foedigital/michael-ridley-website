import { Metadata } from "next";
import TourDates from "@/components/TourDates";
import RequestShow from "@/components/RequestShow";

export const metadata: Metadata = {
  title: "Tour Dates",
  description:
    "See Michael Ridley live! Check upcoming stand-up comedy shows and get tickets.",
};

export default function TourPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/30 to-black" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 blur-3xl"
          style={{ background: "radial-gradient(ellipse, var(--color-primary), transparent)" }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span
              className="inline-block text-sm font-bold uppercase tracking-widest mb-4 animate-fade-in"
              style={{ color: "var(--color-primary)" }}
            >
              On Tour
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up">
              UPCOMING SHOWS
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto animate-fade-in opacity-0 stagger-2">
              Catch Michael Ridley live! Get your tickets before they&apos;re gone.
            </p>
          </div>
        </div>
      </section>

      {/* Tour Dates Section */}
      <section className="py-8 relative">
        <div className="absolute inset-0 bg-black" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <TourDates />
          <RequestShow />
        </div>
      </section>

      {/* Newsletter CTA */}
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
            Never Miss a Show
          </h2>
          <p className="text-black/70 text-xl mb-8 max-w-xl mx-auto">
            Join the newsletter for tour announcements, presale codes, and exclusive content.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-3 px-10 py-4 font-bold text-white bg-black rounded-full transition-all hover:scale-105"
          >
            Join the Swamp
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>
    </main>
  );
}
