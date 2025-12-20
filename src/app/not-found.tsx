import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <div className="text-center">
        {/* Frog Icon */}
        <div
          className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          <svg
            className="w-12 h-12 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h1
          className="text-6xl md:text-8xl font-bold mb-4"
          style={{ color: "var(--color-primary)" }}
        >
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
          Looks like this page hopped away. Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3 font-bold text-white rounded transition-transform hover:scale-105"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            Go Home
          </Link>
          <Link
            href="/tour"
            className="px-8 py-3 font-bold text-black rounded transition-transform hover:scale-105"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            See Tour Dates
          </Link>
        </div>
      </div>
    </main>
  );
}
