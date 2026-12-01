import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { StatBar } from "@/components/ui/StatBar";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";
import { MondayDiagnostic } from "@/components/MondayDiagnostic";
import { getAllPosts } from "@/lib/blog";
import { SITE, RESET } from "@/lib/constants";

const MOVES = [
  "Pray first.",
  "Name your Big Three.",
  "Prepare the meetings that matter.",
  "Look at the horizons.",
];
const REST = ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 lg:pt-28">
        <div className="wrap relative grid lg:grid-cols-12 items-end">
          <div className="relative z-10 lg:col-span-8 pb-14 lg:py-24 settle">
            <h1 className="display-xl text-bone">
              Lead the week <br className="hidden sm:block" />
              <em className="text-gold">before the week leads&nbsp;you.</em>
            </h1>
            <p className="lede mt-9 max-w-xl">
              For faith-driven leaders in churches, schools, and businesses.
              Lessons from the work I&apos;m doing right now, written down
              while they&apos;re fresh. Not theory. Field notes.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button href="/briefing">Get The Briefing</Button>
              <Button href="#monday" variant="text">
                Score your Monday
              </Button>
            </div>
          </div>
          <div className="lg:absolute lg:right-0 lg:bottom-0 lg:w-[38rem] max-w-[26rem] lg:max-w-none mx-auto w-full -mb-6 lg:mb-0">
            <div className="portrait">
              <Image
                src="/images/steve-headshot.jpeg"
                alt="Steve Smith speaking"
                fill
                sizes="(min-width: 1024px) 608px, 416px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* The week */}
      <section aria-label="A four-move Monday routine" className="relative z-10">
        <div className="wrap">
          <div className="week">
            <div className="week-mon">
              <p className="font-display text-2xl font-semibold">Monday</p>
              <ol className="mt-5 space-y-2 list-decimal list-inside text-xl font-medium">
                {MOVES.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ol>
              <p className="mt-6 text-base">Before you open your email.</p>
            </div>
            {REST.map((d) => (
              <div key={d} aria-hidden="true">
                <span className="week-day">{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* From the notebook */}
      <section className="band">
        <div className="wrap">
          <p className="display-lg text-bone max-w-5xl">
            Your routines are already setting a standard. The only question is
            whether it&apos;s the standard you actually want.
          </p>
          <p className="mt-8 text-ash">
            From Season 3, Episode 1:{" "}
            <Link href="/podcast" className="arrow-link">
              The Monday Hour That Decides Your Week
            </Link>
          </p>
        </div>
      </section>

      {/* Diagnostic */}
      <section id="monday" className="band bg-surface scroll-mt-16">
        <div className="wrap grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="display-lg text-bone">
              What did your first hour say?
            </h2>
            <p className="lede mt-6">Four questions. Thirty seconds.</p>
          </div>
          <div className="lg:col-span-7">
            <MondayDiagnostic />
          </div>
        </div>
      </section>

      {/* Steve */}
      <section className="band">
        <div className="wrap">
          <div className="grid lg:grid-cols-12 gap-10">
            <h2 className="display-lg text-bone lg:col-span-5">
              I do this work every day.
            </h2>
            <div className="lg:col-span-7 space-y-5 lede">
              <p>
                I serve as COO and Executive Pastor of Rosedale Ministries,
                home to Maryland&apos;s largest private Christian school. It&apos;s
                a privilege to serve alongside leaders with big vision. My part
                is making sure the budget, the systems, and the people are
                ready to carry it.
              </p>
              <p>
                <Link href="/about" className="arrow-link">
                  More about Steve
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-16">
            <StatBar />
            <p className="mt-5 text-base text-ash">
              Eleven years under budget is a team accomplishment, and I&apos;m
              grateful for that team.
            </p>
          </div>
        </div>
      </section>

      {/* Monday Reset */}
      <section className="bg-gold text-primary">
        <div className="wrap band grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h2 className="display-xl">The Monday Reset</h2>
            <p className="mt-8 text-2xl leading-snug max-w-2xl">
              One ninety-minute session. You leave with a written weekly rhythm
              built for the job you actually have, and we check it four weeks
              later.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="display-lg">{RESET.price}</p>
            <div className="mt-7">
              <Button href="/services" variant="dark">
                How the Reset works
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* The Briefing */}
      <section className="band">
        <div className="wrap grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <h2 className="display-lg text-bone">The Briefing</h2>
            <p className="lede mt-6">
              One real decision, what it cost, and the question it leaves you
              with. Three minutes, every Monday, free.
            </p>
            <div className="mt-10">
              <LeadMagnetForm variant="hero" source="briefing" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="text-ash">Recent writing</h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {recentPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="display-md block py-6 text-bone hover:text-gold-light transition-colors"
                  >
                    {post.title.split(":")[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="band bg-surface">
        <div className="wrap">
          <h2 className="display-xl text-bone">Bring me your Monday.</h2>
          <p className="lede mt-8 max-w-xl">
            Thirty minutes to talk through what keeps hijacking your week, and
            whether a Reset would help.
          </p>
          <div className="mt-10">
            <Button href={SITE.calendlyUrl} external>
              Book a clarity call
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
