"use client";

import { useState } from "react";
import Image from "next/image";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email) {
      setErrorMessage("Please enter your email address");
      setStatus("error");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setErrorMessage("Please enter a valid email address");
      setStatus("error");
      return;
    }

    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 50%, var(--color-accent) 100%)",
        }}
      />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, black 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="relative w-20 h-20 rounded-xl overflow-hidden shadow-2xl animate-float">
            <Image
              src="/images/ridley-radio-logo.jpg"
              alt="Ridley Radio"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold text-black mb-4">
          JOIN THE SWAMP
        </h2>
        <p className="text-black/70 text-lg mb-8 max-w-xl mx-auto">
          Get tour announcements, presale codes, and exclusive content. Be the first to know when new shows drop.
        </p>

        {status === "success" ? (
          <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto animate-scale-in">
            <svg
              className="w-16 h-16 text-black mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <p className="text-black text-xl font-bold">
              You&apos;re in! Welcome to the swamp.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full text-black placeholder-gray-500 bg-white/90 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-black/20 text-lg"
                disabled={status === "loading"}
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-8 py-4 font-bold text-white bg-black rounded-full transition-all hover:scale-105 hover:bg-gray-900 disabled:opacity-70 disabled:cursor-not-allowed text-lg"
              >
                {status === "loading" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Joining...
                  </span>
                ) : (
                  "Subscribe"
                )}
              </button>
            </div>
            {status === "error" && errorMessage && (
              <p className="mt-3 text-black/80 text-sm bg-white/30 rounded-full px-4 py-2 inline-block">
                {errorMessage}
              </p>
            )}
            <p className="mt-6 text-black/60 text-sm">
              No spam, just laughs. Unsubscribe anytime.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
