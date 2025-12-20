import { Metadata } from "next";
import PodcastCard from "@/components/PodcastCard";
import podcastData from "@/../content/podcasts.json";

export const metadata: Metadata = {
  title: "Podcasts",
  description:
    "Listen to Radio Ridley Radio and Banana Phone. New episodes weekly.",
};

export default function PodcastsPage() {
  return (
    <main className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            PODCASTS
          </h1>
          <p className="text-gray-600 text-lg">
            Tune in weekly for comedy, conversations, and chaos.
          </p>
        </div>

        {/* Podcast Cards */}
        <div className="space-y-12">
          {podcastData.podcasts.map((podcast) => (
            <PodcastCard
              key={podcast.id}
              title={podcast.title}
              description={podcast.description}
              schedule={podcast.schedule}
              artwork={podcast.artwork}
              links={podcast.links}
            />
          ))}
        </div>

        {/* Patreon Upsell */}
        <section className="mt-16 text-center">
          <div
            className="p-8 md:p-12 rounded-xl"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {podcastData.patreon.headline}
            </h2>
            <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
              {podcastData.patreon.description}
            </p>
            <a
              href={podcastData.patreon.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 font-bold text-black rounded-full transition-transform hover:scale-105"
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M15.386.524c-4.764 0-8.64 3.876-8.64 8.64 0 4.75 3.876 8.613 8.64 8.613 4.75 0 8.614-3.864 8.614-8.613C24 4.4 20.136.524 15.386.524M.003 23.537h4.22V.524H.003" />
              </svg>
              Join on Patreon
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
