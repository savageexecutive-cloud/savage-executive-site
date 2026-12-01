import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE, RESET } from "@/lib/constants";

export const metadata: Metadata = {
  title: "The Monday Reset",
  description:
    "One ninety-minute session, a written weekly rhythm built for your job, and a check four weeks later. For leaders of churches, schools, and businesses.",
};

const steps = [
  {
    when: "Before we meet",
    title: "You send two things",
    text: "Two ordinary weeks of your calendar, and your Monday score. That’s all. I don’t need your budget or your files.",
  },
  {
    when: "The session",
    title: "Ninety minutes, one on one",
    text: "A private video call. We find what keeps hijacking your week, set the purpose of your first hour, and sort what only you can carry.",
  },
  {
    when: "Within three business days",
    title: "You get it in writing",
    text: "Your weekly rhythm on one page, with the reasoning behind it.",
  },
  {
    when: "Four weeks later",
    title: "We check it",
    text: "Thirty minutes on what held, what slipped, and what to change.",
  },
];

const rhythm = [
  ["Your first hour", "What happens before you open your email, and in what order."],
  ["Your Big Three", "How to name outcomes instead of tasks, with your first week written."],
  ["Your critical meetings", "The few to prepare for, and the ones that only invite you."],
  ["Your horizons", "What to look for tomorrow, this week, and next week, so less of it becomes urgent."],
  ["Your short version", "The five-minute routine for the Monday that doesn’t cooperate."],
];

const faqs = [
  {
    q: "Who should book this?",
    a: "Pastors, executive pastors, heads of school, owners, and operations leaders whose week keeps getting away from them.",
  },
  {
    q: "Is this a productivity system?",
    a: "No. It isn’t about squeezing more in. It decides, in advance, how your hours will serve what matters.",
  },
  {
    q: "Why only four a month?",
    a: "My first responsibility is the organization I serve. Four is what I can do well outside of it.",
  },
  {
    q: "Is it confidential?",
    a: "Yes. Nothing you share is used in the podcast, The Briefing, or anywhere else.",
  },
  {
    q: "What if it doesn’t help?",
    a: "Tell me within 14 days of receiving your written rhythm and I’ll refund you in full.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="pt-44 pb-24">
        <div className="wrap">
          <h1 className="display-xl text-bone">
            The Monday{" "}
            <span className="italic text-gold-light">Reset</span>
          </h1>
          <p className="mt-8 text-xl text-bone/80 leading-relaxed max-w-2xl">
            One session to set the purpose of your week, before the week
            decides for you.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Button href={SITE.calendlyUrl} external>
              Book a clarity call
            </Button>
            <p className="text-bone/80">
              {RESET.price}. First {RESET.foundingSeats} founding seats{" "}
              {RESET.foundingPrice}.
            </p>
          </div>
        </div>
      </section>

      <section className="band bg-surface relative">
        <div className="relative z-10 wrap">
          <Reveal>
            <SectionHeading align="left">How it works</SectionHeading>
          </Reveal>
          <ol className="mt-14 space-y-12">
            {steps.map((s) => (
              <li
                key={s.title}
                className="grid md:grid-cols-[18rem_1fr] gap-2 md:gap-10 border-t border-border pt-6"
              >
                <p className="text-gold">{s.when}</p>
                <div>
                  <h3 className="display-md text-bone">{s.title}</h3>
                  <p className="mt-2 text-bone/80 leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Reveal>
            <SectionHeading align="left">What&rsquo;s on your page</SectionHeading>
          </Reveal>
          <dl className="mt-14 divide-y divide-border border-y border-border">
            {rhythm.map(([t, d]) => (
              <div
                key={t}
                className="py-6 grid md:grid-cols-[18rem_1fr] gap-1 md:gap-10"
              >
                <dt className="display-md text-bone">{t}</dt>
                <dd className="text-bone/80 leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band bg-surface relative">
        <div className="relative z-10 wrap text-left">
          <Reveal>
            <p className="display-xl text-bone">
              {RESET.price}
            </p>
            <p className="mt-6 text-lg text-bone/80 leading-relaxed">
              The first {RESET.foundingSeats} leaders pay {RESET.foundingPrice}{" "}
              in exchange for candid feedback, and a testimonial only if you
              believe it was earned.
            </p>
            <div className="mt-10">
              <Button href={SITE.calendlyUrl} external>
                Book a clarity call
              </Button>
            </div>
            <p className="mt-4 text-ash text-base">
              Thirty minutes to see if it fits. If it doesn&rsquo;t, I&rsquo;ll
              tell you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeading align="left">Questions</SectionHeading>
          <dl className="mt-12 space-y-10">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="display-md text-bone">{f.q}</dt>
                <dd className="mt-2 text-bone/80 leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
