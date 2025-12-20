import { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book Michael Ridley for stand-up shows, podcast appearances, or send a message.",
};

export default function ContactPage() {
  return (
    <main className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            GET IN TOUCH
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            For booking inquiries, podcast appearances, or general questions,
            reach out below.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Stand-Up Booking */}
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 text-center">
            <div
              className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Stand-Up Booking</h3>
            <a
              href="mailto:RadioRidleyRadio@gmail.com?subject=Stand-Up%20Booking%20Inquiry"
              className="text-sm hover:underline"
              style={{ color: "var(--color-primary)" }}
            >
              RadioRidleyRadio@gmail.com
            </a>
          </div>

          {/* Podcast Inquiries */}
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 text-center">
            <div
              className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 0112.728 0"
                />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Podcast / Media</h3>
            <a
              href="mailto:RadioRidleyRadio@gmail.com?subject=Podcast%20Inquiry"
              className="text-sm hover:underline"
              style={{ color: "var(--color-primary)" }}
            >
              RadioRidleyRadio@gmail.com
            </a>
          </div>

          {/* General Questions */}
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 text-center">
            <div
              className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">General Questions</h3>
            <a
              href="mailto:RadioRidleyRadio@gmail.com"
              className="text-sm hover:underline"
              style={{ color: "var(--color-primary)" }}
            >
              RadioRidleyRadio@gmail.com
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-50 rounded-xl p-6 md:p-8">
          <h2
            className="text-2xl font-bold mb-6"
            style={{ color: "var(--color-primary)" }}
          >
            Send a Message
          </h2>
          <ContactForm />
        </div>

        {/* Social Links */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Or find me on social media</p>
          <div className="flex justify-center gap-4">
            <a
              href="https://instagram.com/ridleysweaty"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full shadow-sm border border-gray-100 text-gray-600 hover:text-pink-600 transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://youtube.com/@MichaelRidleyComedy"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full shadow-sm border border-gray-100 text-gray-600 hover:text-red-600 transition-colors"
              aria-label="YouTube"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
