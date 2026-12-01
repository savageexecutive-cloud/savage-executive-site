"use client";

import { useState } from "react";
import { SITE } from "@/lib/constants";

const CHECKS = [
  "I prayed.",
  "I named three outcomes for the week.",
  "I prepared for the meetings that mattered.",
  "I looked at least a week ahead.",
];

function verdict(score: number) {
  if (score === 4) return "You're leading the week. Protect that.";
  if (score >= 2)
    return "You're close. Add the missing one next Monday, and nothing else.";
  return "The week is leading you, and the people waiting on you can feel it.";
}

export function MondayDiagnostic() {
  const [checked, setChecked] = useState<boolean[]>(CHECKS.map(() => false));
  const [scored, setScored] = useState(false);
  const score = checked.filter(Boolean).length;

  const subject = encodeURIComponent(`My Monday score: ${score} of 4`);
  const body = encodeURIComponent(
    `My score was ${score} of 4.\n\nThe one thing that keeps hijacking my Monday is: `
  );

  return (
    <div className="text-left">
      <fieldset>
        <legend className="text-bone/80 leading-relaxed">
          Think back to last Monday. Not the Monday you intended. The one you
          actually had. Before you opened your email:
        </legend>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {CHECKS.map((label, i) => (
            <label
              key={label}
              className="flex items-center gap-4 py-5 cursor-pointer text-xl text-bone/80"
            >
              <input
                type="checkbox"
                className="h-5 w-5 shrink-0 accent-[#c9a227]"
                checked={checked[i]}
                onChange={() =>
                  setChecked((c) => c.map((v, n) => (n === i ? !v : v)))
                }
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {!scored ? (
        <button
          type="button"
          onClick={() => setScored(true)}
          className="mt-8 px-8 py-3.5 bg-gold text-primary-dark  font-medium hover:bg-gold-light transition-colors"
        >
          See my score
        </button>
      ) : (
        <div className="mt-8" aria-live="polite">
          <p className="display-lg text-gold">
            {score} of 4
          </p>
          <p className="display-md text-bone mt-3">
            {verdict(score)}
          </p>
          <p className="mt-4 text-bone/80 leading-relaxed">
            Email me your score and the one thing that keeps hijacking your
            Monday. I read every one, and I&apos;ll send you the one-page
            version of my Monday routine.
          </p>
          <a
            href={`mailto:${SITE.email}?subject=${subject}&body=${body}`}
            className="mt-6 inline-flex px-8 py-3.5 border border-gold text-gold  font-medium hover:bg-gold hover:text-primary-dark transition-colors"
          >
            Email Steve
          </a>
        </div>
      )}
    </div>
  );
}
