import type { Metadata } from "next";
import Link from "next/link";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";
import { Sheet } from "@/components/Sheet";
import { Reveal } from "@/components/ui/Reveal";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "The Briefing: a short Monday email for leaders",
  description:
    "A free Monday email for faith-driven leaders: one insight, one practice, one article, and a question worth your time.",
};

const parts = [
  {
    label: "A short opening",
    text: "One thought to start the week, in a few sentences.",
  },
  {
    label: "One thing to try",
    text: "A single insight and a practice you can use before Friday.",
  },
  {
    label: "This week’s article",
    text: "On clarity, stewardship, margin, wisdom, or multiplication.",
  },
  {
    label: "A resource and a question",
    text: "Something to read, and a question to consider. Hit reply and I’ll read it.",
  },
];

export default function BriefingPage() {
  const recent = getAllPosts().slice(0, 4);

  return (
    <>
      <section className="pt-36 pb-20">
        <div className="wrap grid lg:grid-cols-2 gap-x-20 gap-y-10 items-center">
          <div className="relative z-10">
          <h1 className="display-xl text-bone">
            The Briefing
          </h1>
          <p className="mt-6 text-xl text-bone/80 leading-relaxed">
            One insight, one practice, and one good question, before your week starts asking for things.
          </p>
          <div className="mt-10">
            <LeadMagnetForm source="briefing" />
          </div>
          </div>
          <Sheet />
        </div>
      </section>

      <section className="band bg-surface relative">
        <div className="relative z-10 wrap">
          <Reveal>
            <h2 className="display-md text-bone">
              What&rsquo;s in every issue
            </h2>
          </Reveal>
          <dl className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-8">
            {parts.map((p) => (
              <div key={p.label} className="border-t border-border pt-5">
                <dt className="display-md text-gold-light">{p.label}</dt>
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
