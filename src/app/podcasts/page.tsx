import { Metadata } from "next";
import Image from "next/image";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoGrid from "@/components/VideoGrid";

export const metadata: Metadata = {
  title: "Podcasts",
  description:
    "Listen to Radio Ridley Radio and Banana Phone. Hilarious interviews, voice impressions, and comedy conversations.",
};

const podcastShorts = [
  { id: "iQ3VCBB6_U8", title: "Applying for Jobs as Plankton" },
  { id: "pHvjLCurjTY", title: "Chinese People Eat Rocks with Soy Sauce" },
  { id: "I6cPrauF4Ak", title: "Podcast Clip" },
  { id: "uiSfwcP764Q", title: "Kurt Metzger Explains What Anime is Doing to White People" },
  { id: "opjccCmuqAo", title: "The Hilarious Truth Behind America's Jewish Community" },
  { id: "dYjnaQt3Q7c", title: "Podcast Clip" },
  { id: "hzNcyx2SQN8", title: "Podcast Clip" },
];

const fullEpisodes = [
  {
    id: "LK8gAPK3PNg",
    title: "Deep State Kurp (feat. Kurt Metzger)",
    episode: "Ep. 87",
    guest: "Kurt Metzger",
  },
  {
    id: "EZQKtx3PEuo",
    title: "Deejay Sensei (feat. Getter)",
    episode: "Ep. 108",
    guest: "Getter",
  },
  {
    id: "ZA977RXg6P0",
    title: "Sons of Liberty (feat. Tim Butterly)",
    episode: "Ep. 85",
    guest: "Tim Butterly",
  },
];

const platforms = [
  { name: "Spotify", url: "#", color: "#1DB954" },
  { name: "Apple Podcasts", url: "#", color: "#9933CC" },
  { name: "YouTube", url: "https://youtube.com/@MichaelRidleyComedy", color: "#FF0000" },
  { name: "Patreon", url: "https://patreon.com/radioridleyradio", color: "#FF424D" },
];

export default function PodcastsPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/30 to-black" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 blur-3xl"
          style={{ background: "radial-gradient(ellipse, var(--color-primary), transparent)" }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span
              className="inline-block text-sm font-bold uppercase tracking-widest mb-4 animate-fade-in"
              style={{ color: "var(--color-primary)" }}
            >
              The Shows
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up">
              PODCASTS
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto animate-fade-in opacity-0 stagger-2">
              Hilarious interviews, spot-on voice impressions, and entertaining stories from the world of comedy.
            </p>
          </div>

          {/* Podcast Logos */}
          <div className="flex justify-center gap-8 mb-12 animate-scale-in opacity-0 stagger-3">
            <a
              href="https://www.youtube.com/@MichaelRidleyComedy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-center block hover:scale-105 transition-transform"
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden glow-border animate-float mx-auto mb-4">
                <Image
                  src="/images/ridley-radio-logo.jpg"
                  alt="Radio Ridley Radio"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-white font-bold">Radio Ridley Radio</h3>
              <p className="text-gray-400 text-sm">Every Wednesday</p>
            </a>
            <a
              href="https://www.curios.com/creators/BananaPhone-3EENBY"
              target="_blank"
              rel="noopener noreferrer"
              className="text-center block hover:scale-105 transition-transform"
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden glow-border animate-float mx-auto mb-4" style={{ animationDelay: "0.5s" }}>
                <Image
                  src="/images/banana-phone-logo.jpg"
                  alt="Banana Phone"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-white font-bold">Banana Phone</h3>
              <p className="text-gray-400 text-sm">Every Sunday</p>
            </a>
          </div>

          {/* Platform Links */}
          <div className="flex flex-wrap justify-center gap-4">
            {platforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gray-800 rounded-full font-medium text-white hover:scale-105 transition-all"
              >
                {platform.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 relative">
        <div className="absolute inset-0 bg-gray-900/50" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <p className="text-gray-300 text-lg leading-relaxed">
              Radio Ridley Radio is a comedy podcast hosted by comedian Michael Ridley, featuring hilarious interviews,
              spot-on voice impressions, and entertaining stories from the world of stand-up comedy and beyond.
              Join Michael and his producer Taylor Gorman as they chat with comedians, actors, and other creative talents,
              sharing laughs and insights along the way.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" />

      {/* Podcast Shorts Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-black" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <VideoGrid
            videos={podcastShorts}
            title="Best Clips"
            description="Hilarious moments from recent episodes"
            initialCount={4}
          />
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" />

      {/* Full Episodes Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/30 to-black" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span
              className="inline-block text-sm font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--color-primary)" }}
            >
              Watch Full Episodes
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              FEATURED EPISODES
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Full-length episodes featuring incredible guests
            </p>
          </div>

          <div className="space-y-12">
            {fullEpisodes.map((episode, index) => (
              <div
                key={episode.id}
                className="grid md:grid-cols-2 gap-8 items-center animate-fade-in opacity-0"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <YouTubeEmbed videoId={episode.id} title={episode.title} />
                </div>
                <div className={`space-y-4 ${index % 2 === 1 ? "md:order-1 md:text-right" : ""}`}>
                  <span
                    className="inline-block px-4 py-1 rounded-full text-sm font-bold text-black"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    {episode.episode}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    {episode.title}
                  </h3>
                  <p className="text-gray-400">
                    Featuring special guest <span className="text-white font-medium">{episode.guest}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patreon CTA */}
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
            Want Exclusive Content?
          </h2>
          <p className="text-black/70 text-xl mb-8 max-w-xl mx-auto">
            Join the Patreon for bonus episodes, behind-the-scenes content, and early access to new shows.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://patreon.com/radioridleyradio"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 font-bold text-white bg-black rounded-full transition-all hover:scale-105 inline-flex items-center justify-center gap-3"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M15.386.524c-4.764 0-8.64 3.876-8.64 8.64 0 4.75 3.876 8.613 8.64 8.613 4.75 0 8.614-3.864 8.614-8.613C24 4.4 20.136.524 15.386.524M.003 23.537h4.22V.524H.003" />
              </svg>
              Join on Patreon
            </a>
            <a
              href="https://youtube.com/@MichaelRidleyComedy"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 font-bold text-black bg-white rounded-full transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Subscribe on YouTube
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
