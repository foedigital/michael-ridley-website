import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book Michael Ridley for stand-up shows, podcast appearances, or send a message.",
};

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>
        CONTACT
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Booking: RadioRidleyRadio@gmail.com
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
