import type { Metadata } from "next";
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
  ["Week 5", "", "The Money", "Give each budget an owner, a limit, and a short monthly report. Finish card three."],
  ["Week 7", "With your pastor", "The Meeting", "Build a weekly staff agenda and check what has moved. Finish card four."],
  ["Week 9", "", "The People", "Make clear who owns what, so you don’t become the next bottleneck. Finish card five."],
  ["Week 11", "", "The Drift", "Find what came back to your pastor and correct it."],
  ["Week 13", "With your pastor", "The Proof", "Test all five together and leave with your finished Handoff Plan."],
];

const card = [
  ["A good result", "Every request answered in two business days. No double bookings."],
  ["Decides alone", "Room requests, setup, and routine scheduling"],
  ["Brings to the pastor", "New outside groups, or any conflict with a service"],
  ["Spending limit", "$500 an event, within the approved budget"],
  ["Reports", "Friday: booked, declined, and one concern"],
];

const help = [
  ["Your workspace", "Seven sessions, your five cards, and simple tools for money, meetings, and people. It points out common phrases that could mean two things."],
  ["When you’re stuck", "Fourteen common problems, each with one thing to do and one sentence to say."],
  ["A partner church", "Another pastor and leader doing the same work. You talk for 15 minutes in the weeks without a meeting."],
  ["A workbook", "Everything on paper, including a short part for your pastor in every session."],
  ["A person", "When those don’t settle it, ask. You’ll have an answer within two business days."],
];

const moved = [
  ["The decision", "You decide it, within the limits you both set, without asking first."],
  ["The people", "Your people come to you first."],
  ["The time", "It stays off your pastor’s desk for four straight weeks."],
];

const terms = [
  ["What you’ll leave with", "Five finished Handoff Cards, each with your pastor’s agreement."],
  ["After the 90 days", "You’ll keep the Desk for a full year, with answers, lessons, and videos for whatever comes next."],
  ["If it isn’t right", "Tell me before the third meeting and I’ll refund your church in full."],
  ["If cost is the obstacle", `One seat in each group is ${BOOTCAMP.smallChurchPrice} for a small church that couldn’t come otherwise. Ask on the call.`],
];

const faqs = [
  ["Does my pastor have to come?", "Yes, to three meetings. Authority has to come from the person who holds it. We put those dates on the calendar before you pay."],
  ["My title isn’t executive pastor.", "That’s fine. If you’re taking on operations with your pastor’s trust, this is for you."],
  ["When does the first group begin?", "As soon as three churches are ready. Ask me about dates on the call."],
  ["What will other churches hear?", "Only what you choose to share. Personnel names and church finances stay out of the group. Use the private calls for anything sensitive."],
  ["What if I’m already full?", "Then we decide what you’ll stop, or hand to someone else, before you take on more."],
  ["Does our board need to approve?", "Your bylaws and policies come first. Anything beyond your pastor’s authority goes to your board or deacons."],
  ["What if we need more help?", "Tell me on the call. If the group isn’t right for your church, I’ll say so."],
  ["What doesn’t it cover?", "Personnel disputes, legal or HR advice, bookkeeping, and judging whether someone should keep their job."],
];

const row = "grid md:grid-cols-[16rem_1fr] gap-1 md:gap-10 border-t border-border py-6";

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
            <p className="text-bone">
              The Bootcamp settles those answers with both of you, one
              responsibility at a time.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="wrap">
          <blockquote className="say text-bone">
            &ldquo;&hellip;every great matter they shall bring unto thee, but
            every small matter they shall judge: so shall it be easier for
            thyself, and they shall bear the burden with thee.&rdquo;
          </blockquote>
          <p className="mt-5 text-ash">Exodus 18:22</p>
        </div>
      </section>

      <section className="band bg-surface">
        <div className="wrap">
          <SectionHeading>Seven meetings. Five handoffs.</SectionHeading>
          <ol className="mt-14 border-b border-border">
            {meetings.map(([week, who, title, text]) => (
              <li key={week} className={row}>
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
        </div>
      </section>

      <section className="band">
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

      <section className="pb-28">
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
          <Rows items={moved} />
        </div>
      </section>

      <section className="band bg-surface">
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
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid lg:grid-cols-2 gap-x-20 gap-y-8">
          <SectionHeading>From the receiving end</SectionHeading>
          <div className="lede space-y-5">
            <p>
              I&rsquo;m Steve Smith, an executive pastor. I carry
              responsibilities handed to me, and I hand others to the leaders on
              my team.
            </p>
            <p>
              With a faithful team, I&rsquo;ve led twelve consecutive years
              under budget. I know a handoff needs trust, a clear limit, and a
              date to check it.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="wrap">
          <h2 className="display-xl text-bone">{BOOTCAMP.price}</h2>
          <p className="lede mt-6 max-w-2xl">
            One price covers you and your pastor for all 90 days, and a year of the
            Executive Pastor Desk.
          </p>
          <Rows items={terms} />
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={SITE.calendlyUrl} external>
              Book a free 30-minute call
            </Button>
            <p className="text-ash">If it doesn&rsquo;t fit, I&rsquo;ll tell you.</p>
          </div>
        </div>
      </section>

      <section className="pb-32">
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
