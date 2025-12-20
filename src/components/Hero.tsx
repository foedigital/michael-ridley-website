import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/1.png"
          alt="Michael Ridley performing on stage"
          fill
          className="object-cover object-top"
          priority
          quality={90}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tight text-white"
          style={{ fontFamily: "var(--font-bebas-neue)" }}
        >
          MICHAEL RIDLEY
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8">
          Stand-Up Comedian | Podcaster | The Frogman
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/tour"
            className="px-8 py-4 text-lg font-bold text-black rounded transition-transform hover:scale-105"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            See Me Live
          </Link>
          <Link
            href="/podcasts"
            className="px-8 py-4 text-lg font-bold text-white border-2 border-white rounded transition-colors hover:bg-white hover:text-black"
          >
            Listen to Radio Ridley Radio
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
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
    </section>
  );
}
