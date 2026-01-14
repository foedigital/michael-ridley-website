import tourData from "@/../content/tour-dates.json";
import { formatDateFull } from "@/lib/utils";

export default function TourDates() {
  const allDates = tourData.tourDates.filter(
    (date) => date.status !== "cancelled"
  );

  if (allDates.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-300 text-lg mb-4">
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
      {allDates.map((show, index) => (
        <div
          key={show.id}
          className="group flex flex-col lg:flex-row lg:items-center justify-between p-6 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-all card-hover animate-fade-in opacity-0"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-4 lg:mb-0">
            {/* Date Badge */}
            <div
              className="flex-shrink-0 w-24 h-24 rounded-xl flex flex-col items-center justify-center"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <span className="text-black text-sm font-bold uppercase">
                {new Date(show.date).toLocaleDateString("en-US", { month: "short" })}
              </span>
              <span className="text-black text-3xl font-bold">
                {new Date(show.date).getDate()}
              </span>
              <span className="text-black text-xs">
                {new Date(show.date).toLocaleDateString("en-US", { weekday: "short" })}
              </span>
            </div>

            {/* Venue Info */}
            <div>
              <div className="font-bold text-white text-xl mb-1 group-hover:text-[var(--color-primary)] transition-colors">
                {show.venue}
              </div>
              <div className="text-gray-400 mb-1">
                {show.city}, {show.state}
              </div>
              <div className="text-gray-500 text-sm">{show.time}</div>
            </div>
          </div>

          {/* Ticket Button */}
          <div className="lg:ml-4">
            {show.status === "sold-out" ? (
              <span className="px-8 py-3 bg-gray-800 text-gray-400 font-bold rounded-full inline-block text-center min-w-[160px]">
                SOLD OUT
              </span>
            ) : (
              <a
                href={show.ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 font-bold text-black rounded-full inline-block text-center min-w-[160px] transition-all hover:scale-105 btn-shine"
                style={{ backgroundColor: "var(--color-primary)" }}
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
