import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Austin comedian Michael Ridley, his journey in comedy, and what makes The Frogman tick.",
};

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>
        ABOUT
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Michael Ridley - The Frogman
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
