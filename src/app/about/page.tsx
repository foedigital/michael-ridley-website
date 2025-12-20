import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Austin comedian Michael Ridley, his journey in comedy, and what makes The Frogman tick.",
};

export default function AboutPage() {
  return (
    <main className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            ABOUT THE FROGMAN
          </h1>
        </div>

        {/* Hero Section with Photo and Short Bio */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-16">
          {/* Photo */}
          <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-xl">
            <Image
              src="/images/2.png"
              alt="Michael Ridley"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Short Bio */}
          <div>
            <h2
              className="text-2xl md:text-3xl font-bold mb-4"
              style={{ color: "var(--color-primary)" }}
            >
              Michael Ridley
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Stand-up comedian, podcaster, and the one they call The Frogman.
              Based in Austin, Texas, Michael brings his razor-sharp voice
              impressions and high-energy comedy to stages across the country.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/tour"
                className="px-6 py-3 font-bold text-black rounded transition-transform hover:scale-105"
                style={{ backgroundColor: "var(--color-accent)" }}
              >
                See Me Live
              </Link>
              <Link
                href="/podcasts"
                className="px-6 py-3 font-bold rounded border-2 transition-colors hover:bg-gray-50"
                style={{
                  borderColor: "var(--color-primary)",
                  color: "var(--color-primary)",
                }}
              >
                Listen to Podcasts
              </Link>
            </div>
          </div>
        </div>

        {/* Full Bio */}
        <section className="mb-16">
          <h3
            className="text-2xl font-bold mb-6"
            style={{ color: "var(--color-primary)" }}
          >
            The Story
          </h3>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p className="mb-4">
              Michael Ridley, aka &quot;The Frogman,&quot; is a stand-up
              comedian based in Austin, Texas. Known for his razor-sharp voice
              impressions and high-energy performances, Michael has been making
              audiences laugh at venues across Texas and beyond.
            </p>
            <p className="mb-4">
              He hosts the weekly podcast Radio Ridley Radio, where he dives
              into comedy, pop culture, and conversations with fellow comedians
              and interesting characters. New episodes drop every Wednesday. On
              Sundays, catch him on Banana Phone for more laid-back vibes and
              good times.
            </p>
            <p className="mb-4">
              Michael is also the host of Austin Roast Battle, bringing
              together the best local and touring comics for a night of
              no-holds-barred comedy roasting.
            </p>
            <p>
              When he&apos;s not on stage or behind a microphone, Michael is
              probably doing something that&apos;ll end up as a story in his
              next set.
            </p>
          </div>
        </section>

        {/* What I Do Section */}
        <section className="mb-16">
          <h3
            className="text-2xl font-bold mb-6"
            style={{ color: "var(--color-primary)" }}
          >
            What I Do
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Stand-Up */}
            <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                  />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Stand-Up Comedy</h4>
              <p className="text-gray-600 text-sm">
                Headlining and featuring at clubs and theaters across Texas and
                beyond.
              </p>
            </div>

            {/* Radio Ridley Radio */}
            <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 0112.728 0"
                  />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">
                Radio Ridley Radio
              </h4>
              <p className="text-gray-600 text-sm">
                Weekly podcast every Wednesday. Comedy, conversations, and
                chaos.
              </p>
            </div>

            {/* Austin Roast Battle */}
            <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
                  />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">
                Austin Roast Battle
              </h4>
              <p className="text-gray-600 text-sm">
                Hosting Austin&apos;s premier comedy roast battle event.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center p-8 md:p-12 rounded-xl bg-gray-50">
          <h3
            className="text-2xl md:text-3xl font-bold mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Want to Work Together?
          </h3>
          <p className="text-gray-600 mb-6">
            For booking inquiries, podcast appearances, or just to say hi.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 font-bold text-white rounded transition-transform hover:scale-105"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            Get in Touch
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
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </section>
      </div>
    </main>
  );
}
