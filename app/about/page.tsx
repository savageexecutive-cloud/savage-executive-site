import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { QuoteBlock } from "@/components/ui/QuoteBlock";
import { StatBar } from "@/components/ui/StatBar";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Steve Smith",
  description:
    "COO and Executive Pastor Steve Smith on leading the week before the week leads you, with field notes from running a church and a school.",
};

const credentials = [
  {
    title: "Current Role",
    items: [
      "COO/Executive Pastor, Rosedale Ministries",
      "160 full and part-time employees",
      "250+ weekly volunteers",
      "Multiple P&Ls across education, camps, ministry",
      "Maryland’s largest private Christian school",
      "$30M+ in property, including the primary church campus",
    ],
  },
  {
    title: "Sales Background",
    items: [
      "15 years in professional sales",
      "Revenue generation and pipeline management",
      "Client relationship building",
      "Quota achievement and business development",
      "Understanding both sides: revenue AND operations",
    ],
  },
  {
    title: "Financial Track Record",
    items: [
      "12 consecutive years under budget",
      "Reserve strategy and long-range capital planning",
      "Led $15M+ in property purchases and renovations",
    ],
  },
  {
    title: "Content & Teaching",
    items: [
      "Host, The Savage Executive Podcast",
      "Forthcoming book: Stories That Shape Business",
      "Speaker on leadership, finance, and stewardship",
      "Deep study of Proverbs and Ecclesiastes applied to business",
    ],
  },
];

const proverbs = [
  {
    reference: "Proverbs 27:23, KJV",
    text: "Be thou diligent to know the state of thy flocks, and look well to thy herds.",
  },
  {
    reference: "Proverbs 21:5, KJV",
    text: "The thoughts of the diligent tend only to plenteousness; but of every one that is hasty only to want.",
  },
  {
    reference: "Proverbs 11:14, KJV",
    text: "Where no counsel is, the people fall: but in the multitude of counsellors there is safety.",
  },
];

const convictions = [
  {
    label: "Serve the vision",
    text: "Great organizations need someone who casts the vision and someone who makes it work on Monday. I have the privilege of doing the second job for leaders whose vision I believe.",
  },
  {
    label: "Know the numbers",
    text: "A budget is a plan with a conscience. I bring financial discipline and plain reporting to the people who own the decisions, so a yes is a real yes.",
  },
  {
    label: "Build the bench",
    text: "Twelve consecutive years under budget is the work of a whole team. My favorite result is watching leaders I serve with carry more than they thought they could.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Steve Smith",
          jobTitle: "COO and Executive Pastor",
          url: `${SITE.url}/about`,
          image: `${SITE.url}/images/steve-headshot.jpeg`,
          worksFor: {
            "@type": "Organization",
            name: "Rosedale Ministries",
          },
          description:
            "COO and Executive Pastor Steve Smith on leading the week before the week leads you, with field notes from running a church and a school.",
          knowsAbout: [
            "Financial Strategy",
            "Operational Excellence",
            "Strategic Planning",
            "Leadership Development",
            "Real Estate Acquisitions",
          ],
          sameAs: [
            "https://x.com/SavageExec",
            "https://www.linkedin.com/in/savageexecutive/",
          ],
        }}
      />
      <section className="relative overflow-hidden pt-32 lg:pt-28">
        <div className="wrap grid lg:grid-cols-12 items-end gap-10">
          <div className="lg:col-span-7 lg:py-20 settle">
            <h1 className="display-xl text-bone">Steve Smith</h1>
            <p className="display-md italic text-gold mt-5">
              COO and Executive Pastor, Rosedale Ministries
            </p>
            <p className="lede mt-9 max-w-xl">
              I run the operations of a church and a school, and I write down
              what the work is teaching me.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <Image
                src="/images/steve-portrait.webp"
                alt="Steve Smith"
                width={1189}
                height={1514}
                sizes="(min-width: 1024px) 544px, 90vw"
                className="w-full max-w-[34rem] h-auto"
                priority
              />
          </div>
        </div>
      </section>

      <section className="band bg-surface">
        <div className="wrap grid lg:grid-cols-12 gap-10">
          <p className="display-md text-bone lg:col-span-5">
            Fifteen years in sales. More than a decade in operations. One calling.
          </p>
          <div className="lg:col-span-7 space-y-6 lede">
            <p>
              For over 26 years, I&rsquo;ve been in the trenches of business and
              ministry leadership. Sales taught me how to generate revenue.
              Operations has taught me how to manage complexity, and what
              becomes possible when a good team combines discipline with
              wisdom.
            </p>
            <p>
              Today I run a 160-person organization with multiple P&amp;Ls,
              commercial real estate operations, and Maryland&rsquo;s largest
              private Christian school. Savage Executive is where I share what
              that work is teaching me with other leaders who carry real
              weight.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="display-lg text-bone">How I lead</h2>
          <dl className="mt-14 border-t border-border">
            {convictions.map((c) => (
              <div
                key={c.label}
                className="grid lg:grid-cols-12 gap-3 lg:gap-10 py-9 border-b border-border"
              >
                <dt className="display-md italic text-gold lg:col-span-5">
                  {c.label}
                </dt>
                <dd className="lede lg:col-span-7">{c.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-16">
            <StatBar />
          </div>
        </div>
      </section>

      <section className="band bg-surface">
        <div className="wrap grid md:grid-cols-2 gap-x-16 gap-y-14">
          {credentials.map((cred) => (
            <div key={cred.title}>
              <h2 className="display-md text-bone">{cred.title}</h2>
              <ul className="mt-5 space-y-2 text-bone/80">
                {cred.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap grid lg:grid-cols-3 gap-14">
          {proverbs.map((p) => (
            <QuoteBlock key={p.reference} quote={p.text} citation={p.reference} />
          ))}
        </div>
      </section>

      <section className="band bg-surface">
        <div className="wrap">
          <h2 className="display-xl text-bone">Bring me your Monday.</h2>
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
