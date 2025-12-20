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

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setStatus("success");
    setCity("");
    setEmail("");
  };

  return (
    <section className="mt-16 p-8 bg-gray-50 rounded-lg">
      <div className="max-w-2xl mx-auto text-center">
        <h3
          className="text-2xl font-bold mb-2"
          style={{ color: "var(--color-primary)" }}
        >
          Want Me in Your City?
        </h3>
        <p className="text-gray-600 mb-6">
          Don&apos;t see a show near you? Let me know where you want me to perform!
        </p>

        {status === "success" ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <svg
              className="w-10 h-10 mx-auto mb-3"
              style={{ color: "var(--color-primary)" }}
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
            <p className="font-semibold" style={{ color: "var(--color-primary)" }}>
              Request submitted!
            </p>
            <p className="text-gray-600 text-sm mt-1">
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
                className="flex-1 px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2"
                style={
                  {
                    "--tw-ring-color": "var(--color-primary)",
                  } as React.CSSProperties
                }
                disabled={status === "loading"}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email (optional)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2"
                style={
                  {
                    "--tw-ring-color": "var(--color-primary)",
                  } as React.CSSProperties
                }
                disabled={status === "loading"}
              />
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="px-8 py-3 font-bold text-white rounded transition-transform hover:scale-105 disabled:opacity-70"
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
