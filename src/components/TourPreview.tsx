import Link from "next/link";
import tourData from "@/../content/tour-dates.json";
import { formatDate } from "@/lib/utils";

export default function TourPreview() {
  const upcomingDates = tourData.tourDates
    .filter((date) => date.status !== "cancelled")
    .slice(0, 3);

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <span
            className="inline-block text-sm font-bold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            On Tour
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            CATCH ME LIVE
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Upcoming shows in Austin and beyond. Get your tickets before they sell out.
          </p>
        </div>

        <div className="space-y-4 mb-10">
          {upcomingDates.map((show, index) => (
            <div
              key={show.id}
              className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-all card-hover animate-fade-in opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4 sm:mb-0">
                {/* Date badge */}
                <div
                  className="flex-shrink-0 w-20 h-20 rounded-xl flex flex-col items-center justify-center"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  <span className="text-black text-sm font-bold uppercase">
                    {new Date(show.date).toLocaleDateString("en-US", { month: "short" })}
                  </span>
                  <span className="text-black text-2xl font-bold">
                    {new Date(show.date).getDate()}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-white text-lg group-hover:text-[var(--color-primary)] transition-colors">
                    {show.venue}
                  </div>
                  <div className="text-gray-400">
                    {show.city}, {show.state}
                  </div>
                  <div className="text-gray-500 text-sm">{show.time}</div>
                </div>
              </div>
              <div>
                {show.status === "sold-out" ? (
                  <span className="px-6 py-3 bg-gray-800 text-gray-400 font-bold rounded-full inline-block">
                    SOLD OUT
                  </span>
                ) : (
                  <a
                    href={show.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 font-bold text-black rounded-full inline-block transition-all hover:scale-105 btn-shine"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    Get Tickets
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/tour"
            className="inline-flex items-center gap-3 px-8 py-4 border-2 rounded-full font-bold transition-all hover:scale-105 hover:bg-white/5"
            style={{
              borderColor: "var(--color-primary)",
              color: "var(--color-primary)",
            }}
          >
            View All Dates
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
        </div>
      </div>
    </section>
  );
}
