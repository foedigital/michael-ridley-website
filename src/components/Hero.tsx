"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/1.png"
          alt="Michael Ridley performing on stage"
          fill
          className="object-cover object-top"
          priority
          quality={90}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        {/* Noise texture */}
        <div className="absolute inset-0 noise-overlay" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse"
          style={{ backgroundColor: "var(--color-primary)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl opacity-15 animate-pulse"
          style={{ backgroundColor: "var(--color-accent)", animationDelay: "1s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        {/* Logo badge */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-8 animate-fade-in">
          <div className="relative w-8 h-8 rounded overflow-hidden">
            <Image
              src="/images/ridley-radio-logo.jpg"
              alt="Ridley Radio"
              fill
              className="object-cover"
            />
          </div>
          <span className="text-gray-300 text-sm font-medium">Austin, Texas</span>
        </div>

        {/* Main heading with gradient */}
        <h1
          className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 tracking-tight animate-slide-up"
          style={{ fontFamily: "var(--font-bebas-neue)" }}
        >
          <span className="gradient-text">MICHAEL</span>
          <br />
          <span className="text-white">RIDLEY</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-gray-300 mb-4 animate-fade-in opacity-0 stagger-2">
          Stand-Up Comedian | Podcaster | Voice Impressionist
        </p>

        {/* Shows info */}
        <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-in opacity-0 stagger-3">
          <a
            href="https://www.youtube.com/@MichaelRidleyComedy"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          >
            <div className="relative w-6 h-6 rounded overflow-hidden">
              <Image
                src="/images/ridley-radio-logo.jpg"
                alt="Radio Ridley Radio"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-gray-400 text-sm">Wednesdays</span>
          </a>
          <a
            href="https://www.curios.com/creators/BananaPhone-3EENBY"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          >
            <div className="relative w-6 h-6 rounded overflow-hidden">
              <Image
                src="/images/banana-phone-logo.jpg"
                alt="Banana Phone"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-gray-400 text-sm">Sundays</span>
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in opacity-0 stagger-4">
          <Link
            href="/tour"
            className="group px-10 py-4 text-lg font-bold text-black rounded-full transition-all hover:scale-105 btn-shine animate-pulse-glow"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            <span className="flex items-center justify-center gap-2">
              See Me Live
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
          <Link
            href="/standup"
            className="px-10 py-4 text-lg font-bold text-white border-2 rounded-full transition-all hover:scale-105 hover:bg-white/10"
            style={{ borderColor: "var(--color-primary)" }}
          >
            Watch Clips
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-gray-500 text-xs uppercase tracking-widest">Scroll</span>
          <svg
            className="w-6 h-6"
            style={{ color: "var(--color-primary)" }}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
