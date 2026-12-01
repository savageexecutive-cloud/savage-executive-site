"use client";

import { useState } from "react";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";
import { SITE } from "@/lib/constants";

const CHECKS = [
  "I prayed.",
  "I named three outcomes for the week.",
  "I prepared for the meetings that mattered.",
  "I looked at least a week ahead.",
];

function verdict(score: number) {
  if (score === 4) return "You’re leading the week. Protect that.";
  if (score >= 2)
    return "You’re close. Add the missing one next Monday, and nothing else.";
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
        <legend className="lede">
          Think back to last Monday. Not the Monday you intended. The one you
          actually had. Before you opened your email:
        </legend>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {CHECKS.map((label, i) => (
            <label
              key={label}
              className="flex items-center gap-4 py-6 cursor-pointer font-display text-[1.65rem] leading-tight font-light text-bone"
            >
              <input
                type="checkbox"
                className="check"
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
          className="mt-10 px-8 py-4 border border-gold/70 text-gold-light hover:bg-bone hover:border-bone hover:text-primary transition-colors duration-300"
        >
          See my score
        </button>
      ) : (
        <div className="mt-8" aria-live="polite">
          <p className="display-lg text-gold-light">
            {score} of 4
          </p>
          <p className="display-md text-bone mt-3">
            {verdict(score)}
          </p>
          <p className="lede mt-6">
            Want the routine on one page? I&rsquo;ll send it, with The Briefing
            on Mondays.
          </p>
          <div className="mt-6">
            <LeadMagnetForm source="monday-diagnostic" />
          </div>
          <p className="mt-8 text-ash">
            Or{" "}
            <a
              className="arrow-link"
              href={`mailto:${SITE.email}?subject=${subject}&body=${body}`}
            >
              email me your score
            </a>{" "}
            and what keeps hijacking your Monday. I read every one.
          </p>
        </div>
      )}
    </div>
  );
}
