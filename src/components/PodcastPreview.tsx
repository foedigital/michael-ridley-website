import Image from "next/image";
import Link from "next/link";

const platforms = [
  {
    name: "Spotify",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
    url: "#",
  },
  {
    name: "Apple Podcasts",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M5.34 0A5.328 5.328 0 000 5.34v13.32A5.328 5.328 0 005.34 24h13.32A5.328 5.328 0 0024 18.66V5.34A5.328 5.328 0 0018.66 0H5.34zm6.525 2.568c2.336 0 4.448.902 6.056 2.587 1.224 1.272 1.912 2.619 2.264 4.392.12.59-.12 1.2-.59 1.54-.468.342-1.08.39-1.608.118-.466-.24-.788-.652-.924-1.18-.224-.876-.636-1.692-1.224-2.424-1.18-1.464-2.932-2.316-4.8-2.316-3.56 0-6.48 2.796-6.616 6.312-.08 2.076.675 4.02 2.12 5.46 1.404 1.404 3.28 2.196 5.28 2.196 1.4 0 2.732-.384 3.856-1.104l.148-.096c.444-.288 1-.312 1.46-.06.46.252.752.708.784 1.224.032.468-.176.912-.552 1.2l-.18.132c-1.56 1.08-3.42 1.68-5.4 1.68-2.724 0-5.28-1.08-7.188-3.036C2.652 17.256 1.5 14.496 1.62 11.58 1.8 7.056 5.34 3.432 9.816 3.12c.692-.048 1.38-.024 2.048.048v-.6zm-.094 3.696a5.356 5.356 0 00-4.476 2.556c-.9 1.404-1.2 3.12-.84 4.8.384 1.788 1.464 3.324 3.024 4.308.696.444 1.476.732 2.28.876v-2.868c-.492-.12-.948-.324-1.356-.612-.9-.624-1.476-1.5-1.668-2.46-.192-.9-.036-1.836.42-2.616.756-1.284 2.1-2.1 3.588-2.1 1.14 0 2.22.444 3.036 1.248.804.792 1.26 1.86 1.26 2.988 0 1.584-.852 3.024-2.22 3.768-.276.144-.564.252-.864.324v2.892c.972-.18 1.896-.564 2.7-1.14 1.992-1.44 3.144-3.756 3.072-6.18-.048-1.62-.708-3.156-1.86-4.332-1.212-1.236-2.832-1.932-4.548-1.98-.18-.012-.36-.012-.552 0v.528zm.108 5.256c-.9 0-1.62.72-1.62 1.608 0 .54.264 1.032.696 1.332v5.772c0 .468.384.852.864.852h.12c.48 0 .864-.384.864-.852V14.46c.432-.3.696-.792.696-1.332 0-.888-.72-1.608-1.62-1.608z" />
      </svg>
    ),
    url: "#",
  },
  {
    name: "YouTube",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    url: "https://youtube.com/@MichaelRidleyComedy",
  },
];

export default function PodcastPreview() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            RADIO RIDLEY RADIO
          </h2>
          <p className="text-gray-600 text-lg">New episodes every Wednesday</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Podcast Image */}
          <div className="relative aspect-square max-w-md mx-auto md:mx-0 rounded-lg overflow-hidden shadow-xl">
            <Image
              src="/images/4.png"
              alt="Radio Ridley Radio podcast"
              fill
              className="object-cover"
            />
          </div>

          {/* Podcast Info */}
          <div>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              Join Michael Ridley every Wednesday for comedy, conversations, and
              chaos. Featuring hilarious guests, wild stories, and the
              unfiltered energy that only The Frogman can bring.
            </p>

            {/* Platform Links */}
            <div className="mb-8">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Listen On
              </p>
              <div className="flex gap-4">
                {platforms.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                    aria-label={`Listen on ${platform.name}`}
                  >
                    {platform.icon}
                    <span className="text-sm font-medium">{platform.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <Link
              href="/podcasts"
              className="inline-flex items-center gap-2 px-6 py-3 font-bold text-white rounded transition-transform hover:scale-105"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              All Podcasts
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
      </div>
    </section>
  );
}
