import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE, BOOTCAMP } from "@/lib/constants";

export const metadata: Metadata = {
  title: "The Executive Pastor Bootcamp",
  description:
    "In 90 days, take five responsibilities off your pastor’s desk, with the authority to carry them. For executive pastors, administrators, and assistant pastors, together with their pastor.",
};

const handoffs = [
  ["Building calendar", 2],
  ["Volunteer scheduling", 3],
  ["Purchases within budget", 5],
  ["The weekly staff meeting", 7],
  ["Operations staff", 9],
] as const;

const meetings = [
  ["Week 1", "With your pastor", "The Role", "Choose your five responsibilities and begin the first Handoff Card. You finish it on a private call, and it moves in week 2."],
  ["Week 3", "", "The Week", "Set your Monday Hour so the new work has a place. Finish card two."],
  ["Week 5", "", "The Money", "Set up Budget Centers. Each budget gets one owner, a limit, and a short monthly report, so your pastor doesn’t have to approve every purchase. Finish card three."],
  ["Week 7", "With your pastor", "The Meeting", "Build a weekly staff agenda and check what has moved. Finish card four."],
  ["Week 9", "", "The People", "Make clear who owns what, so you don’t become the next bottleneck. Finish card five."],
  ["Week 11", "", "The Drift", "Find what came back to your pastor and correct it."],
  ["Week 13", "With your pastor", "The Proof", "Test all five together and leave with your finished Handoff Plan."],
];

const plan = [
  ["Book a call", "We’ll see whether the Bootcamp fits your church."],
  ["Choose your five", "You and your pastor pick them together in week 1."],
  ["Hand them off", "One card at a time, each with your pastor’s agreement."],
];

const card = [
  ["A good result", "Every request answered in two business days. No double bookings."],
  ["Decides alone", "Room requests, setup, and routine scheduling"],
  ["Brings to the pastor", "New outside groups, or any conflict with a service"],
  ["Spending limit", "$500 an event, within the approved budget"],
  ["Reports", "Friday: booked, declined, and one concern"],
];

const help = [
  ["Your workspace", "Your sessions, your five cards, and simple tools for money, meetings, and people. When you’re stuck, find your problem and you’ll have one thing to do and one sentence to say. There’s a workbook if you’d rather use paper."],
  ["A partner church", "Another pastor and leader doing the same work. You talk for 15 minutes in the weeks without a meeting."],
  ["Steve", "When those don’t settle it, ask me. You’ll have an answer within two business days."],
];

const moved = [
  ["The decision", "You decide it, within the limits you both set, without asking first."],
  ["The people", "Your people come to you first."],
  ["The time", "It stays off your pastor’s desk for four straight weeks."],
];

const options = [
  {
    name: "The Executive Pastor Desk",
    price: BOOTCAMP.deskPrice,
    per: "a year",
    how: "On your own. Opening soon.",
    rows: [
      ["Choose this if", "You want answers and tools for this week, and you don’t need meetings."],
      ["Time with Steve", "None. Everything is written and recorded for you."],
      ["What you get", "Answers for what lands on your desk, short lessons, videos, and the Budget Center tools."],
      ["To begin", "I’ll announce it in the Briefing when it’s ready."],
    ],
  },
  {
    name: "The Bootcamp",
    price: BOOTCAMP.price,
    per: "per church",
    how: "With Steve and other churches",
    main: true,
    rows: [
      ["Choose this if", "You and your pastor are ready to move five responsibilities, and you’d like to learn beside other churches."],
      ["Time with Steve", "Seven 90-minute group meetings and two private calls."],
      ["What you get", "Five finished Handoff Cards, your first Budget Center, and a year of the Desk."],
      ["To begin", "Book a free call. A group starts when three churches are ready."],
    ],
  },
  {
    name: "The Private Bootcamp",
    price: BOOTCAMP.privatePrice,
    per: "per church",
    how: "With Steve, only your church",
    rows: [
      ["Choose this if", "You need to speak more freely, or you can’t make the group’s dates."],
      ["Time with Steve", "Seven one-hour meetings, on dates we choose together."],
      ["What you get", "The same five handoffs and first Budget Center, built around your church, and a year of the Desk."],
      ["To begin", "Book a free call. I take one church at a time."],
    ],
  },
];

const terms = [
  ["Who it covers", "You and your pastor, for all 90 days."],
  ["After the 90 days", "You’ll keep the Desk for a full year, with answers, lessons, and videos for whatever comes next."],
  ["If it isn’t right", "Tell me before the third meeting and I’ll refund your church in full."],
  ["If cost is the obstacle", `One seat in each group Bootcamp is ${BOOTCAMP.smallChurchPrice} for a small church that couldn’t come otherwise. Ask on the call.`],
];

const faqs = [
  ["Does my pastor have to come?", "Yes, to three meetings. Authority has to come from the person who holds it. We put those dates on the calendar before you pay."],
  ["My title isn’t executive pastor.", "That’s fine. If you’re taking on operations with your pastor’s trust, this is for you."],
  ["When does the first group begin?", "As soon as three churches are ready. Ask me about dates on the call."],
  ["What will other churches hear?", "Only what you choose to share. Personnel names and church finances stay out of the group. Use the private calls for anything sensitive."],
  ["What if I’m already full?", "Then we decide what you’ll stop, or hand to someone else, before you take on more."],
  ["Does our board need to approve?", "Your bylaws and policies come first. Anything beyond your pastor’s authority goes to your board or deacons."],
  ["What doesn’t it cover?", "Personnel disputes, legal or HR advice, bookkeeping, and judging whether someone should keep their job."],
];

const row = "grid md:grid-cols-[16rem_1fr] gap-1 md:gap-10 border-t border-border py-6";

function BookCall({ children }: { children?: React.ReactNode }) {
  return (
    <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
      <Button href={SITE.calendlyUrl} external>
        Book a free 30-minute call
      </Button>
      {children && <p className="text-ash max-w-md">{children}</p>}
    </div>
  );
}

function Rows({ items }: { items: string[][] }) {
  return (
    <dl className="mt-12 border-b border-border">
      {items.map(([t, d]) => (
        <div key={t} className={row}>
          <dt className="text-gold">{t}</dt>
          <dd className="text-bone/80 leading-relaxed max-w-2xl">{d}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function BootcampPage() {
  return (
    <>
      <section className="pt-40 pb-24">
        <div className="wrap">
          <p className="text-lg text-bone/80">{BOOTCAMP.name}</p>
          <h1 className="mt-5 text-bone boot-title">
            You were given the work.
            <br />
            <span className="italic text-gold-light">Were you given the decision?</span>
          </h1>
          <p className="lede mt-8 max-w-2xl">
            In 90 days, take five responsibilities off your pastor&rsquo;s desk,
            with the authority to carry them.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={SITE.calendlyUrl} external>
              Book a free 30-minute call
            </Button>
            <p className="text-ash max-w-md">
              For executive pastors, administrators, and assistant pastors,
              together with their pastor.
            </p>
          </div>

          <figure className="mt-20">
            <div className="flex justify-between text-ash">
              <span>On your pastor&rsquo;s desk</span>
              <span className="text-gold-light">In your hands</span>
            </div>
            <ul className="mt-3">
              {handoffs.map(([name, week]) => (
                <li key={name} className="pt-4 pb-5">
                  <p className="flex justify-between items-baseline gap-4">
                    <span className="font-display text-2xl text-bone">{name}</span>
                    <span className="text-ash whitespace-nowrap">Week {week}</span>
                  </p>
                  <div
                    className="strand"
                    style={{ "--at": `${((week - 1) / 13) * 100}%` } as React.CSSProperties}
                  />
                </li>
              ))}
            </ul>
            <figcaption className="mt-3 text-ash">
              An example, lightest to heaviest, across 13 weeks. You and your
              pastor choose your five.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="pb-28">
        <div className="wrap grid lg:grid-cols-2 gap-x-20 gap-y-8">
          <SectionHeading>You carry the job. The answer is still down the hall.</SectionHeading>
          <div className="lede space-y-5">
            <p>
              You&rsquo;re responsible for the building, but the purchase waits.
              You lead the staff, but they check with the pastor first. You try
              not to overstep, and you try not to bring everything back.
            </p>
            <p>
              Your pastor may want to let go and still not know what to hand
              you, how far you may go, or when to check.
            </p>
            <p>
              Until that&rsquo;s settled, the work stays yours, the answer stays
              his, and the staff learn to wait.
            </p>
            <p className="text-bone">
              The Bootcamp settles those answers with both of you, one
              responsibility at a time.
            </p>
          </div>
        </div>
      </section>

      <section className="lit">
        <div className="wrap">
          <blockquote className="say text-bone">
            &ldquo;&hellip;every great matter they shall bring unto thee, but
            every small matter they shall judge: so shall it be easier for
            thyself, and they shall bear the burden with thee.&rdquo;
          </blockquote>
          <p className="mt-5 text-ash">Exodus 18:22</p>
        </div>
      </section>

      <section className="band raised">
        <div className="wrap grid lg:grid-cols-2 gap-x-20 gap-y-8">
          <SectionHeading>For your pastor</SectionHeading>
          <div className="lede space-y-5">
            <p className="text-bone">Everything runs through you. Hand off the first five.</p>
            <p>
              You keep the preaching, the vision, the doctrine, and the
              shepherding. You set every limit, and you decide what comes back
              to you.
            </p>
            <p>
              You attend three of the seven meetings, join two private calls,
              and talk with your leader for 20 minutes each week.
            </p>
            <p className="text-bone">Keep the calling. Share the load.</p>
            <BookCall />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeading>Three steps to begin</SectionHeading>
          <ol className="mt-12 grid md:grid-cols-3 gap-x-14 gap-y-10">
            {plan.map(([title, text], i) => (
              <li key={title} className="border-t border-gold/50 pt-6">
                <p className="text-gold">{i + 1}</p>
                <h3 className="mt-2 display-md text-bone">{title}</h3>
                <p className="mt-2 text-bone/80 leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-28 md:pb-40">
        <div className="wrap">
          <SectionHeading>Seven meetings. Five handoffs.</SectionHeading>
          <ol className="weeks mt-14">
            {meetings.map(([week, who, title, text]) => (
              <li key={week} className={who ? "both" : undefined}>
                <p className="text-gold">
                  {week}
                  {who && <span className="block text-ash">{who}</span>}
                </p>
                <div>
                  <h3 className="display-md text-bone">{title}</h3>
                  <p className="mt-2 text-bone/80 leading-relaxed max-w-2xl">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="lede mt-10 max-w-3xl">
            Three to six churches meet by video for 90 minutes, every other week.
            Your church also gets two private calls. Plan on about two hours a
            week for you, and one for your pastor.
          </p>
          <BookCall>You won&rsquo;t be asked to decide on the call.</BookCall>
        </div>
      </section>

      <section className="band raised">
        <div className="wrap grid lg:grid-cols-2 gap-x-24 gap-y-16 items-center">
          <div>
            <SectionHeading>One page for each responsibility</SectionHeading>
            <div className="lede mt-8 space-y-5 max-w-xl">
              <p>
                A Handoff Card says what you decide, what you may spend, and
                what comes back to your pastor. You both agree to it before
                anything moves.
              </p>
              <p>
                You finish with five cards, the announcement for each, and a
                simple weekly report. Together, they&rsquo;re your Handoff Plan.
              </p>
            </div>
          </div>
          <div className="handoff-card">
            <p className="tag">Handoff Card, example</p>
            <h3>Building calendar</h3>
            <dl>
              {card.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="pt-28 pb-28">
        <div className="wrap">
          <SectionHeading subtitle="Most handoffs are tested on an ordinary Tuesday. You’ll have what you need when that happens.">
            Help between the meetings
          </SectionHeading>
          <Rows items={help} />
        </div>
      </section>

      <section className="pb-28">
        <div className="wrap">
          <SectionHeading>How we know it moved</SectionHeading>
          <dl className="proofs mt-14">
            {moved.map(([t, d]) => (
              <div key={t}>
                <dt className="text-gold">{t}</dt>
                <dd className="text-bone">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="raised host">
        <div className="wrap">
          <Image
            src="/images/steve-portrait.webp"
            alt="Steve Smith"
            width={1189}
            height={1514}
            sizes="(min-width: 1024px) 460px, 80vw"
          />
          <div className="lede space-y-5">
            <SectionHeading className="mb-10">From the receiving end</SectionHeading>
            <p>
              I&rsquo;m Steve Smith, an executive pastor. I carry
              responsibilities handed to me, and I hand others to the leaders on
              my team: 160 people on staff and more than 250 volunteers.
            </p>
            <p>
              With a faithful team, I&rsquo;ve led twelve consecutive years
              under budget. I know a handoff needs trust, a clear limit, and a
              date to check it.
            </p>
          </div>
        </div>
      </section>

      <section className="pt-28 pb-28">
        <div className="wrap">
          <SectionHeading subtitle="Not sure which one fits? Book a call, and I’ll help you choose.">
            Choose the help you need
          </SectionHeading>
          <ul className="options mt-16">
            {options.map((o) => (
              <li key={o.name} className={o.main ? "main" : undefined}>
                <div>
                  <h3 className="display-md text-bone">{o.name}</h3>
                  <p className="mt-2 text-ash">{o.how}</p>
                </div>
                <p className="price text-bone">
                  {o.price} <span className="text-ash">{o.per}</span>
                </p>
                {o.rows.map(([t, d]) => (
                  <div key={t} className="border-t border-border pt-4 pb-6">
                    <p className="text-gold">{t}</p>
                    <p className="mt-1 text-bone/80 leading-relaxed">{d}</p>
                  </div>
                ))}
              </li>
            ))}
          </ul>
          <h3 className="mt-20 display-md text-bone">With either Bootcamp</h3>
          <Rows items={terms} />
          <BookCall>
            We&rsquo;ll talk through your church and the five responsibilities you
            might move. You won&rsquo;t be asked to decide on the call. If the
            Bootcamp doesn&rsquo;t fit, I&rsquo;ll tell you.
          </BookCall>
          <p className="mt-10 text-bone/80">
            Not ready to talk?{" "}
            <Link href="/briefing" className="arrow-link">
              Read the Briefing
            </Link>
            , a short, free email each Monday.
          </p>
        </div>
      </section>

      <section className="band raised">
        <div className="wrap">
          <SectionHeading>Questions</SectionHeading>
          <dl className="mt-12 grid md:grid-cols-2 gap-x-20 gap-y-10">
            {faqs.map(([q, a]) => (
              <div key={q}>
                <dt className="font-display text-2xl text-bone">{q}</dt>
                <dd className="mt-2 text-bone/80 leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-20 text-ash">
            Already in the Bootcamp?{" "}
            <a className="arrow-link" href="/workspace">
              Open your workspace
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
