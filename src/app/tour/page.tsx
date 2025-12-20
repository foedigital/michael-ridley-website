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
    <main className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            UPCOMING SHOWS
          </h1>
          <p className="text-gray-600 text-lg">
            Catch Michael Ridley live! Check below for upcoming dates and get
            your tickets before they&apos;re gone.
          </p>
        </div>

        {/* Tour Dates List */}
        <TourDates />

        {/* Request a Show Section */}
        <RequestShow />
      </div>
    </main>
  );
}
