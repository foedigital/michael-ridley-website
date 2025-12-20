import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Podcasts",
  description:
    "Listen to Radio Ridley Radio and Banana Phone. New episodes weekly.",
};

export default function PodcastsPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>
        PODCASTS
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Radio Ridley Radio &amp; Banana Phone
      </p>
      <Link
        href="/"
        className="px-6 py-3 border-2 rounded"
        style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
      >
        Back to Home
      </Link>
    </main>
  );
}
