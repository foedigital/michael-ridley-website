import tourData from "@/../content/tour-dates.json";
import { formatDateFull } from "@/lib/utils";

export default function TourDates() {
  const allDates = tourData.tourDates.filter(
    (date) => date.status !== "cancelled"
  );

  if (allDates.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg mb-4">
          No upcoming shows scheduled right now.
        </p>
        <p className="text-gray-500">
          Sign up for the newsletter to be the first to know when new dates are
          announced!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {allDates.map((show) => (
        <div
          key={show.id}
          className="flex flex-col lg:flex-row lg:items-center justify-between p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100"
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-4 lg:mb-0">
            {/* Date */}
            <div className="lg:w-48">
              <div
                className="text-lg font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                {formatDateFull(show.date)}
              </div>
              <div className="text-gray-500 text-sm">{show.time}</div>
            </div>

            {/* Venue Info */}
            <div>
              <div className="font-semibold text-gray-900 text-lg">
                {show.venue}
              </div>
              <div className="text-gray-500">
                {show.city}, {show.state}
              </div>
            </div>
          </div>

          {/* Ticket Button */}
          <div className="lg:ml-4">
            {show.status === "sold-out" ? (
              <span className="px-8 py-3 bg-gray-200 text-gray-600 font-bold rounded inline-block text-center min-w-[140px]">
                SOLD OUT
              </span>
            ) : (
              <a
                href={show.ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 font-bold text-black rounded inline-block text-center min-w-[140px] transition-transform hover:scale-105"
                style={{ backgroundColor: "var(--color-accent)" }}
              >
                Get Tickets
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
