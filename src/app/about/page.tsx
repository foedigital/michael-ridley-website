import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import YouTubeEmbed from "@/components/YouTubeEmbed";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Austin comedian Michael Ridley, his journey in comedy, and what makes The Frogman tick.",
};

const socialLinks = [
  { name: "Instagram", handle: "@ridleysweaty", url: "https://instagram.com/ridleysweaty" },
  { name: "YouTube", handle: "@MichaelRidleyComedy", url: "https://youtube.com/@MichaelRidleyComedy" },
  { name: "TikTok", handle: "@michaelridleycomedy", url: "https://tiktok.com/@michaelridleycomedy" },
];

export default function AboutPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/30 to-black" />
        <div
          className="absolute top-0 right-0 w-[600px] h-[400px] opacity-20 blur-3xl"
          style={{ background: "radial-gradient(ellipse, var(--color-primary), transparent)" }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Photo */}
            <div className="relative animate-fade-in">
              <div
                className="absolute -inset-4 rounded-2xl opacity-30 blur-xl"
                style={{ backgroundColor: "var(--color-primary)" }}
              />
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden glow-border">
                <Image
                  src="/images/2.png"
                  alt="Michael Ridley"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Bio */}
            <div className="animate-slide-up">
              <span
                className="inline-block text-sm font-bold uppercase tracking-widest mb-4"
                style={{ color: "var(--color-primary)" }}
              >
                About
              </span>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                MICHAEL RIDLEY
              </h1>
              <p className="text-xl text-gray-300 mb-2">
                aka &quot;The Frogman&quot;
              </p>
              <p className="text-gray-400 text-sm mb-6">Austin, Texas | it/him</p>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Stand-up comedian, podcaster, and the one they call The Frogman. Based in Austin, Texas,
                Michael brings his razor-sharp voice impressions and high-energy comedy to stages across the country.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/tour"
                  className="px-8 py-4 font-bold text-black rounded-full transition-all hover:scale-105 btn-shine"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  See Me Live
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 font-bold rounded-full border-2 transition-all hover:scale-105 hover:bg-white/5"
                  style={{
                    borderColor: "var(--color-primary)",
                    color: "var(--color-primary)",
                  }}
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" />

      {/* Story Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gray-900/30" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Story</h2>
          </div>

          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              Michael Ridley is a stand-up comedian based in Austin, Texas. Known for his razor-sharp voice
              impressions and high-energy performances, Michael has been making audiences laugh at venues
              across Texas and beyond.
            </p>
            <p>
              He hosts the weekly podcast <span className="text-white font-medium">Radio Ridley Radio</span>,
              where he dives into comedy, pop culture, and conversations with fellow comedians and interesting
              characters. New episodes drop every Wednesday. On Sundays, catch him on
              <span className="text-white font-medium"> Banana Phone</span> for more laid-back vibes and good times.
            </p>
            <p>
              Michael is also the host of <span className="text-white font-medium">Austin Roast Battle</span>,
              bringing together the best local and touring comics for a night of no-holds-barred comedy roasting.
            </p>
            <p>
              When he&apos;s not on stage or behind a microphone, Michael is probably doing something
              that&apos;ll end up as a story in his next set.
            </p>
          </div>
        </div>
      </section>

      {/* What I Do Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-black" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span
              className="inline-block text-sm font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--color-primary)" }}
            >
              What I Do
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">The Work</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Stand-Up */}
            <div className="p-8 rounded-2xl bg-gray-900/50 border border-gray-800 card-hover">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Stand-Up Comedy</h3>
              <p className="text-gray-400">
                Headlining and featuring at clubs and theaters across Texas and beyond.
                High-energy sets with razor-sharp voice impressions.
              </p>
            </div>

            {/* Radio Ridley Radio */}
            <div className="p-8 rounded-2xl bg-gray-900/50 border border-gray-800 card-hover">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 0112.728 0" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Radio Ridley Radio</h3>
              <p className="text-gray-400">
                Weekly podcast every Wednesday. Comedy, conversations, chaos, and incredible guests.
              </p>
            </div>

            {/* Austin Roast Battle */}
            <div className="p-8 rounded-2xl bg-gray-900/50 border border-gray-800 card-hover">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Austin Roast Battle</h3>
              <p className="text-gray-400 mb-4">
                Hosting Austin&apos;s premier comedy roast battle event. No-holds-barred comedy roasting.
              </p>
              <a
                href="https://www.instagram.com/roastbattleaustin/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
                style={{ color: "var(--color-primary)" }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                @roastbattleaustin
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Austin Roast Battle Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gray-900/50" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span
                className="inline-block text-sm font-bold uppercase tracking-widest mb-4"
                style={{ color: "var(--color-primary)" }}
              >
                Featured Event
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Austin Roast Battle</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Michael hosts Austin&apos;s premier comedy roast battle event, bringing together the best
                local and touring comics for a night of no-holds-barred comedy roasting.
              </p>
              <a
                href="https://www.instagram.com/roastbattleaustin/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-white hover:scale-105 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                @roastbattleaustin
              </a>
            </div>
            <div>
              <YouTubeEmbed videoId="CpffC3RiXDU" title="Austin Roast Battle" />
              <p className="text-gray-400 text-sm mt-3 text-center">
                Watch Austin Roast Battle highlights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gray-900/30" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Follow Along</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-gray-800 rounded-xl hover:bg-gray-700 transition-all hover:scale-105 text-center min-w-[200px]"
              >
                <span className="block text-white font-bold">{social.name}</span>
                <span className="text-gray-400 text-sm">{social.handle}</span>
              </a>
            ))}
          </div>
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
            Want to Work Together?
          </h2>
          <p className="text-black/70 text-xl mb-8">
            For booking inquiries, podcast appearances, or just to say hi.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-4 font-bold text-white bg-black rounded-full transition-all hover:scale-105"
          >
            Get in Touch
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
