"use client";

import { useState } from "react";

const PLAYBOOK = {
  href: "/the-savage-advantage-playbook.pdf",
  label: "The Savage Advantage Playbook",
};
const MONDAY = { href: "/the-monday-hour.pdf", label: "The Monday Hour" };

export function LeadMagnetForm({
  source = "playbook-homepage",
  className = "",
}: {
  source?: string;
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const monday = source.startsWith("briefing") || source.startsWith("monday");
  const gift = monday ? MONDAY : PLAYBOOK;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className={className}>
        <p className="display-md text-gold-light">One click left.</p>
        <p className="mt-3 max-w-md text-bone/80">
          Check your inbox and confirm your email. The Briefing starts the next
          Monday. If you don&rsquo;t see the message, look in Promotions or
          Spam.
        </p>
        <p className="mt-4">
          <a href={gift.href} className="arrow-link">
            Open {gift.label}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`max-w-[31rem] ${className}`}>
      <div className="join">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          aria-label="Your email"
          autoComplete="email"
          required
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading"
            ? "Sending..."
            : monday
              ? "Get The Briefing"
              : "Get the Playbook"}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-3 text-red-400">
          That didn&rsquo;t go through. Please try again.
        </p>
      )}
      <p className="mt-4 text-base text-ash">
        {monday
          ? "Free. Comes with The Monday Hour, a one-page routine."
          : "Plus The Briefing every Monday. Unsubscribe anytime."}
      </p>
    </form>
  );
}
