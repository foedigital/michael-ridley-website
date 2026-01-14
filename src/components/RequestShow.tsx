"use client";

import { useState } from "react";

export default function RequestShow() {
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!city.trim()) {
      return;
    }

    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setStatus("success");
    setCity("");
    setEmail("");
  };

  return (
    <section className="mt-16 p-8 md:p-12 rounded-2xl bg-gray-900/50 border border-gray-800">
      <div className="max-w-2xl mx-auto text-center">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Want Me in Your City?
        </h3>
        <p className="text-gray-400 mb-8">
          Don&apos;t see a show near you? Let me know where you want me to perform!
        </p>

        {status === "success" ? (
          <div className="rounded-xl p-8 animate-scale-in" style={{ backgroundColor: "var(--color-primary)" }}>
            <svg
              className="w-12 h-12 mx-auto mb-4 text-black"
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
            <p className="font-bold text-black text-xl">
              Request submitted!
            </p>
            <p className="text-black/70 mt-2">
              Thanks for letting me know. I&apos;ll try to make it happen!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City, State"
                required
                className="flex-1 px-5 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                disabled={status === "loading"}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email (optional)"
                className="flex-1 px-5 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                disabled={status === "loading"}
              />
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="px-10 py-4 font-bold text-black rounded-full transition-all hover:scale-105 disabled:opacity-70 btn-shine"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              {status === "loading" ? "Submitting..." : "Request a Show"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
