import Link from "next/link";
import tourData from "@/../content/tour-dates.json";
import { formatDate } from "@/lib/utils";

export default function TourPreview() {
  // Show only the first 3 upcoming dates
  const upcomingDates = tourData.tourDates
    .filter((date) => date.status !== "cancelled")
    .slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            CATCH ME LIVE
          </h2>
          <p className="text-gray-600 text-lg">
            Upcoming shows in Austin and beyond
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {upcomingDates.map((show) => (
            <div
              key={show.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4 sm:mb-0">
                <div
                  className="text-lg font-bold"
                  style={{ color: "var(--color-primary)" }}
                >
                  {formatDate(show.date)}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{show.venue}</div>
                  <div className="text-gray-500">
                    {show.city}, {show.state}
                  </div>
                </div>
              </div>
              <div>
                {show.status === "sold-out" ? (
                  <span className="px-6 py-2 bg-gray-200 text-gray-600 font-bold rounded inline-block">
                    SOLD OUT
                  </span>
                ) : (
                  <a
                    href={show.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 font-bold text-black rounded inline-block transition-transform hover:scale-105"
                    style={{ backgroundColor: "var(--color-accent)" }}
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
            className="inline-flex items-center gap-2 px-6 py-3 border-2 rounded font-semibold transition-colors hover:bg-gray-100"
            style={{
              borderColor: "var(--color-primary)",
              color: "var(--color-primary)",
            }}
          >
            View All Dates
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
