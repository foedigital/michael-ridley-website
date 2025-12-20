import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>
        MICHAEL RIDLEY
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Stand-Up Comedian | Podcaster | The Frogman
      </p>
      <div className="flex gap-4">
        <Link
          href="/tour"
          className="px-6 py-3 font-bold text-black rounded"
          style={{ backgroundColor: 'var(--color-accent)' }}
        >
          See Me Live
        </Link>
        <Link
          href="/podcasts"
          className="px-6 py-3 border-2 rounded"
          style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
        >
          Listen to Podcast
        </Link>
      </div>
      {/* Test div to verify Tailwind is working */}
      <div className="mt-8 p-4 bg-green-800 text-white rounded">
        Tailwind CSS is working!
      </div>
    </main>
  );
}
