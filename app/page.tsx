import Image from "next/image";
import Link from "next/link";
import { Dial } from "@/components/Dial";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";
import { MondayDiagnostic } from "@/components/MondayDiagnostic";
import { Sheet } from "@/components/Sheet";
import { getAllPosts } from "@/lib/blog";

const MOVES = [
  "Pray first.",
  "Name your Big Three.",
  "Prepare the meetings that matter.",
  "Look at the horizons.",
];

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-art">
          <Image
            src="/images/steve-portrait.webp"
            alt="Steve Smith"
            width={1189}
            height={1514}
            sizes="(min-width: 1024px) 640px, 92vw"
            className="hero-man"
            priority
          />
        </div>
        <div className="wrap hero-copy settle">
          <h1 className="display-xl text-bone">
            Lead the week
            <br />
            <em className="text-gold-light">before</em> the week
            <br />
            leads you.
          </h1>
          <p className="lede mt-8 max-w-[28rem]">
            The Briefing is a short Monday email for faith-driven leaders in
            churches, schools, and businesses.
          </p>
          <LeadMagnetForm source="briefing" className="mt-6" />
        </div>
      </section>

      {/* The hour */}
      <section className="hour" aria-label="A four-move Monday routine">
        <div className="wrap grid lg:grid-cols-[1fr_1.35fr] gap-14 items-center">
          <div>
            <h2 className="display-lg text-bone">
              One hour decides the{" "}
              <em className="text-gold-light whitespace-nowrap">other 167.</em>
            </h2>
            <p className="lede mt-7 max-w-md">
              There are 168 hours in your week. Four moves, before you open
              your email, set the direction for the rest.
            </p>
          </div>
          <div className="dial-hold">
            <Dial />
            <ol className="dial-list">
              {MOVES.map((m, i) => (
                <li key={m}>
                  <b>{i + 1}</b>
                  <span>{m}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Steve */}
      <section className="pb-[clamp(5.5rem,11vw,10.5rem)]">
        <div className="wrap">
          <p className="say text-bone">
            I serve as an executive pastor.{" "}
            <span>
              160 people on staff, more than 250 volunteers, and twelve years
              under budget, thanks to a faithful team.
            </span>{" "}
            I write down what the work teaches me.
          </p>
          <p className="mt-8">
            <Link href="/about" className="arrow-link">
              More about Steve
            </Link>
          </p>
        </div>
      </section>

      {/* Diagnostic */}
      <section id="monday" className="band border-t border-border scroll-mt-16">
        <div className="wrap grid lg:grid-cols-[1fr_1.35fr] gap-14">
          <div>
            <h2 className="display-lg text-bone">
              What did your first hour say?
            </h2>
            <p className="lede mt-7">Four questions. Thirty seconds.</p>
          </div>
          <MondayDiagnostic />
        </div>
      </section>

      {/* The one ask */}
      <section className="band border-t border-border">
        <div className="wrap grid lg:grid-cols-2 gap-x-20 gap-y-10 items-center">
          <Sheet />
          <div className="relative z-10">
            <h2 className="display-lg text-bone">
              Start next Monday{" "}
              <em className="text-gold-light">differently.</em>
            </h2>
            <p className="lede mt-7 mb-6 max-w-md">
              Get The Briefing, and The Monday Hour to print and keep on your
              desk.
            </p>
            <LeadMagnetForm source="briefing" />
          </div>
        </div>
      </section>

      {/* Writing */}
      <section className="band border-t border-border">
        <div className="wrap grid lg:grid-cols-[1fr_1.35fr] gap-14">
          <h2 className="display-lg text-bone">Read a few first</h2>
          <ul className="divide-y divide-border border-y border-border">
            {recentPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="display-md block py-7 text-bone hover:text-gold-light transition-colors"
                >
                  {post.title.split(":")[0]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Further help */}
      <section className="pb-28">
        <div className="wrap grid md:grid-cols-2 gap-x-20 gap-y-12 border-t border-border pt-16">
          <div>
            <h2 className="display-md text-bone">Given the work, but not the decision?</h2>
            <p className="mt-4 text-ash max-w-md">
              The Executive Pastor Bootcamp helps you and your pastor move five
              responsibilities in 90 days, with clear limits for each.
            </p>
            <p className="mt-5">
              <Link href="/bootcamp" className="arrow-link">
                See the Bootcamp
              </Link>
            </p>
          </div>
          <div>
            <h2 className="display-md text-bone">Rather listen?</h2>
            <p className="mt-4 text-ash max-w-md">
              Season 3 begins January 2027 with The Monday Hour That Decides
              Your Week.
            </p>
            <p className="mt-5">
              <Link href="/podcast" className="arrow-link">
                Go to the podcast
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
