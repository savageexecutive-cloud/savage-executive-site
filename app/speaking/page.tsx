import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SITE, SPEAKING_TOPICS, VENUE_TYPES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Speaking & Keynotes",
  description:
    "Leadership, stewardship, and clarity for leaders who carry real weight. Staff retreats, conferences, and executive gatherings.",
};

const differentiators = [
  {
    title: "Real systems, not motivational fluff",
    description:
      "Every talk is built around frameworks leaders can implement immediately. The energy fades. The systems stay.",
  },
  {
    title: "From experience, not theory",
    description:
      "Everything I teach, I do daily running a 160-person, multi-entity organization.",
  },
  {
    title: "Biblical wisdom, naturally integrated",
    description:
      "Not preachy. Not forced. Just ancient wisdom applied to modern leadership challenges.",
  },
  {
    title: "Customized, not canned",
    description:
      "I tailor content to your audience, your challenges, your context.",
  },
];

export default function SpeakingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-44 pb-24">
        <div className="wrap">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <Reveal animation="slide-left">
              <div>
                <h1 className="display-xl text-bone">
                  For leaders who carry real weight
                </h1>
                <p className="mt-6 text-lg text-bone/80 leading-relaxed">
                  I speak to leaders who are building under pressure and want
                  clarity that lasts. Not motivation&mdash;transformation.
                </p>
                <div className="mt-8">
                  <Button href={SITE.calendlyUrl} external>
                    Book Steve
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="portrait w-full max-w-[34rem]">
                <Image
                  src="/images/steve-headshot.jpeg"
                  alt="Steve Smith speaking"
                  fill
                  sizes="(min-width: 1024px) 544px, 90vw"
                  className="object-cover"
                  priority
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="band bg-surface relative">
        <div className="relative z-10 wrap">
          <Reveal>
            <div className="text-left">
              <h2 className="display-lg text-bone">
                Signature topics
              </h2>
              <p className="mt-4 text-bone/80">
                Three lanes. One theme: helping leaders build things that last.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {SPEAKING_TOPICS.map((topic, i) => (
              <Reveal key={topic.number} delay={i * 150}>
                <div className="border-t border-border pt-8 h-full">
                  <h3 className="display-md text-bone mt-4 mb-3">
                    {topic.title}
                  </h3>
                  <p className="text-bone/80 leading-relaxed mb-6">
                    {topic.description}
                  </p>
                  <ul className="space-y-3">
                    {topic.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-ash text-base"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal Venues + Differentiators */}
      <section className="band">
        <div className="wrap">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            {/* Venues */}
            <Reveal animation="slide-left">
              <div>
                <h2 className="display-md text-bone mb-4">
                  Ideal settings
                </h2>
                <p className="text-bone/80 mb-8">
                  I speak to leaders who don&apos;t need hype, but wisdom they
                  can apply immediately.
                </p>
                <div className="space-y-6">
                  {VENUE_TYPES.map((venue) => (
                    <div
                      key={venue.title}
                      className="border-b border-border pb-6"
                    >
                      <h3 className="text-lg font-semibold text-bone">
                        {venue.title}
                      </h3>
                      <p className="mt-1 text-ash text-base">
                        {venue.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Differentiators */}
            <Reveal delay={200}>
              <div className="h-fit">
                <h2 className="display-md text-bone mb-8">
                  What sets my talks apart
                </h2>
                <div className="space-y-8">
                  {differentiators.map((d) => (
                    <div key={d.title}>
                      <h3 className="text-lg font-semibold text-gold">
                        {d.title}
                      </h3>
                      <p className="mt-2 text-bone/80">{d.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band bg-surface relative overflow-hidden">
        
        <Reveal>
          <div className="relative wrap text-left">
            <h2 className="display-lg text-bone">
              Bring clarity to your next event
            </h2>
            <p className="mt-6 text-lg text-bone/80 leading-relaxed">
              Let&apos;s talk about your audience, your goals, and how I can
              deliver a session that changes how your leaders think and operate.
            </p>
            <div className="mt-10">
              <Button href={SITE.calendlyUrl} external>
                Book Steve
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
