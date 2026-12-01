import type { Metadata } from "next";
import Link from "next/link";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";
import { Reveal } from "@/components/ui/Reveal";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "The Briefing: field notes for your Monday",
  description:
    "A free three-minute Monday email. One real decision from one real week, and the question it leaves you with.",
};

const parts = [
  {
    label: "The decision",
    text: "A real call from a real week of running a church and a school. Names and private details stay out.",
  },
  {
    label: "The principle",
    text: "The one line worth keeping, and where Scripture says it better.",
  },
  {
    label: "The move",
    text: "What I'd do this week. Fifteen minutes or less.",
  },
  {
    label: "The question",
    text: "One to sit with, or to bring to your team. Hit reply and I'll read it.",
  },
];

export default function BriefingPage() {
  const recent = getAllPosts().slice(0, 4);

  return (
    <>
      <section className="pt-44 pb-20">
        <div className="wrap text-left">
          <h1 className="display-xl text-bone">
            The Briefing
          </h1>
          <p className="mt-6 text-xl text-bone/80 leading-relaxed">
            Field notes for your Monday. Three minutes, before your week starts asking for things.
          </p>
          <div className="mt-10">
            <LeadMagnetForm variant="hero" source="briefing" />
          </div>
        </div>
      </section>

      <section className="band bg-surface relative">
        <div className="relative z-10 wrap">
          <Reveal>
            <h2 className="display-md text-bone">
              What&apos;s in every issue
            </h2>
          </Reveal>
          <dl className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-8">
            {parts.map((p) => (
              <div key={p.label} className="border-t border-border pt-5">
                <dt className="text-xl font-display text-gold">{p.label}</dt>
                <dd className="mt-2 text-bone/80 leading-relaxed">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="display-md text-bone">
            Recent writing
          </h2>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {recent.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="block py-5 text-bone/80 hover:text-gold transition-colors"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
