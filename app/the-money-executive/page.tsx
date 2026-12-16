import type { Metadata } from "next";
import { MoneyExecutiveWaitlistForm } from "@/components/MoneyExecutiveWaitlistForm";
import { Reveal } from "@/components/ui/Reveal";

// Quiet waitlist page. Not in the nav or sitemap, and not indexed,
// while the Executive Pastor Bootcamp stays the one featured offer.
export const metadata: Metadata = {
  title: "The Money Executive: join the waitlist",
  description:
    "A personal finance course from Steve Smith. You run it. God owns it. Join the waitlist to hear when it opens.",
  robots: { index: false, follow: true },
};

const editions = [
  {
    name: "Church edition",
    text: "For pastors, church staff, and members. The same system, taught from Scripture, for families who want their money to match what they believe.",
  },
  {
    name: "Workplace edition",
    text: "For employers who want to help their people. A practical way to run a household budget, offered through work.",
  },
];

export default function MoneyExecutivePage() {
  return (
    <>
      <section className="pt-36 pb-20">
        <div className="wrap *:max-w-3xl">
          <p className="text-base uppercase tracking-[0.18em] text-gold-light">
            A Savage Executive program &middot; Coming soon
          </p>
          <h1 className="mt-6 display-xl text-bone">The Money Executive</h1>
          <p className="mt-8 display-md text-gold-light">
            You run it. God owns it.
          </p>
          <p className="mt-8 text-xl text-bone/80 leading-relaxed">
            A personal finance course for people who want to lead their money
            the way a good executive leads a company: with a plan, with clear
            limits, and with someone to answer to.
          </p>
          <div className="mt-10">
            <MoneyExecutiveWaitlistForm />
          </div>
        </div>
      </section>

      <section className="band bg-surface relative">
        <div className="relative z-10 wrap *:max-w-3xl">
          <Reveal>
            <h2 className="display-md text-bone">Where this comes from</h2>
          </Reveal>
          <div className="mt-8 space-y-6 text-lg text-bone/80 leading-relaxed">
            <p>
              My work is running the operations and finances of a large
              ministry. Every budget we build answers to someone, and for
              twelve years in a row our team has finished under it.
            </p>
            <p>
              The habits that keep an organization steady are the same ones
              that keep a household steady. A plan before the month starts.
              One person who owns each decision. A short, honest look at the
              numbers. And the settled knowledge that the money was never yours
              to begin with.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap *:max-w-3xl">
          <Reveal>
            <h2 className="display-md text-bone">The idea</h2>
          </Reveal>
          <div className="mt-8 space-y-6 text-lg text-bone/80 leading-relaxed">
            <p>
              A CEO runs the company but doesn&rsquo;t own it. Every decision
              answers to the shareholders.
            </p>
            <p>
              A steward works the same way. You make the decisions about your
              money, every day. But it belongs to the Owner, and one day you
              give an account.
            </p>
          </div>
          <blockquote className="mt-10 border-l-2 border-gold pl-6">
            <p className="display-md text-bone">
              &ldquo;The earth is the Lord&rsquo;s, and everything in
              it.&rdquo;
            </p>
            <cite className="mt-3 block text-base not-italic text-ash">
              Psalm 24:1
            </cite>
          </blockquote>
          <p className="mt-10 text-lg text-bone/80 leading-relaxed">
            The Money Executive teaches you to run your money like it matters,
            because it does, and to remember whose it is.
          </p>
        </div>
      </section>

      <section className="band bg-surface relative">
        <div className="relative z-10 wrap *:max-w-3xl">
          <Reveal>
            <h2 className="display-md text-bone">Two editions</h2>
          </Reveal>
          <dl className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-8">
            {editions.map((e) => (
              <div key={e.name} className="border-t border-border pt-5">
                <dt className="display-md text-gold-light">{e.name}</dt>
                <dd className="mt-2 text-bone/80 leading-relaxed">{e.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap *:max-w-3xl">
          <h2 className="display-md text-bone">
            Hear first when it opens
          </h2>
          <p className="mt-4 text-lg text-bone/80 leading-relaxed">
            Leave your email and I&rsquo;ll send one note when The Money
            Executive launches.
          </p>
          <div className="mt-8">
            <MoneyExecutiveWaitlistForm />
          </div>
        </div>
      </section>
    </>
  );
}
