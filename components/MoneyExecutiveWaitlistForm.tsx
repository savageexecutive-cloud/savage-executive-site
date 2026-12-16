"use client";

import { useState } from "react";

const EDITIONS = [
  { value: "church", label: "Church" },
  { value: "workplace", label: "Workplace" },
  { value: "both", label: "Both" },
] as const;

export function MoneyExecutiveWaitlistForm({
  className = "",
}: {
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [edition, setEdition] = useState<string>("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/money-executive-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, edition: edition || undefined }),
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
        <p className="display-md text-gold-light">You&rsquo;re on the list.</p>
        <p className="mt-3 max-w-md text-bone/80">
          I&rsquo;ll email you when The Money Executive opens. Nothing else
          until then.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`max-w-[31rem] ${className}`}>
      <fieldset>
        <legend className="text-base text-ash">
          Which edition interests you?
        </legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {EDITIONS.map((o) => (
            <label
              key={o.value}
              className={`cursor-pointer border px-4 py-2 text-base transition-colors ${
                edition === o.value
                  ? "border-gold text-gold-light"
                  : "border-border text-bone/80 hover:border-border-light"
              }`}
            >
              <input
                type="radio"
                name="edition"
                value={o.value}
                checked={edition === o.value}
                onChange={() => setEdition(o.value)}
                className="sr-only"
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="join mt-6">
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
          {status === "loading" ? "Sending..." : "Tell me when it opens"}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-3 text-red-400">
          That didn&rsquo;t go through. Please try again.
        </p>
      )}
      <p className="mt-4 text-base text-ash">
        One email when it launches. Unsubscribe anytime.
      </p>
    </form>
  );
}
