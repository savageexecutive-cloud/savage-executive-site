"use client";

import { useState } from "react";

type Variant = "inline" | "hero";

export function LeadMagnetForm({
  variant = "inline",
  source = "playbook-homepage",
}: {
  variant?: Variant;
  source?: string;
}) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, source }),
      });

      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={`text-left ${variant === "hero" ? "py-4" : "py-6"}`}
      >
        <p className="text-gold font-display text-2xl">You&apos;re in.</p>
        <p className="mt-2 text-bone/80 text-base">
          Your free Playbook is ready now:{" "}
          <a
            href="/the-savage-advantage-playbook.pdf"
            className="text-gold underline"
          >
            open The Savage Advantage
          </a>
          . The Briefing arrives Mondays.
        </p>
      </div>
    );
  }

  const inputBase =
    "w-full px-0 py-3 bg-transparent border-0 border-b border-border-light text-bone placeholder:text-ash focus:outline-none focus:border-gold transition-colors";

  if (variant === "hero") {
    return (
      <form onSubmit={handleSubmit} className="max-w-xl">
        <div className="flex flex-col sm:flex-row gap-x-8 gap-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="First name"
            aria-label="First name"
            autoComplete="given-name"
            required
            className={`${inputBase} flex-1`}
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            aria-label="Email address"
            autoComplete="email"
            required
            className={`${inputBase} flex-1`}
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="mt-3 w-full px-8 py-3.5 bg-gold text-primary-dark text-base font-medium hover:bg-gold-light transition-colors disabled:opacity-50 "
        >
          {status === "loading"
            ? "Sending..."
            : source === "briefing" ? "Send me The Briefing" : "Get the free Playbook"}
        </button>
        {status === "error" && (
          <p className="text-red-400 text-base text-left mt-2">
            Something went wrong. Please try again.
          </p>
        )}
        <p className="mt-3 text-base text-ash text-left">
          {source === "briefing" ? "Includes The Savage Advantage Playbook. Unsubscribe anytime." : "Plus The Briefing every Monday. Unsubscribe anytime."}
        </p>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-x-8 gap-y-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="First name"
            aria-label="First name"
            autoComplete="given-name"
          required
          className={`${inputBase} flex-1`}
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
            aria-label="Email address"
            autoComplete="email"
          required
          className={`${inputBase} flex-1`}
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full px-6 py-3 bg-gold text-primary-dark text-base font-medium hover:bg-gold-light transition-colors disabled:opacity-50 "
      >
        {status === "loading" ? "Sending..." : source === "briefing" ? "Send me The Briefing" : "Get the free Playbook"}
      </button>
      {status === "error" && (
        <p className="text-red-400 text-base text-left mt-2">
          Something went wrong. Please try again.
        </p>
      )}
      <p className="mt-2 text-base text-ash text-left">
        {source === "briefing" ? "Includes The Savage Advantage Playbook. Unsubscribe anytime." : "Plus The Briefing every Monday. Unsubscribe anytime."}
      </p>
    </form>
  );
}
