import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Leadership, stewardship, and strategy for faith-driven leaders. By Steve Smith.",
};

export default function BlogPage() {
  const [latest, ...rest] = getAllPosts();

  return (
    <>
      <section className="pt-44 pb-20">
        <div className="wrap settle">
          <h1 className="display-xl text-bone">Writing</h1>
          <p className="lede mt-8 max-w-xl">
            Clarity, stewardship, margin, wisdom, and multiplication, for
            leaders who carry real weight.
          </p>
        </div>
      </section>

      {latest && (
        <section className="bg-surface">
          <Link href={`/blog/${latest.slug}`} className="block group">
            <div className="wrap band grid lg:grid-cols-12 gap-8">
              <p className="text-gold lg:col-span-3">Latest, on {latest.category.toLowerCase()}</p>
              <div className="lg:col-span-9">
                <h2 className="display-lg text-bone group-hover:text-gold-light transition-colors">
                  {latest.title}
                </h2>
                <p className="lede mt-6 max-w-2xl">{latest.excerpt}</p>
              </div>
            </div>
          </Link>
        </section>
      )}

      <section className="band">
        <div className="wrap">
          <ul className="border-t border-border">
            {rest.map((post) => (
              <li key={post.slug} className="border-b border-border">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid lg:grid-cols-12 gap-2 lg:gap-8 py-7 items-baseline"
                >
                  <span className="text-ash lg:col-span-3">{post.category}</span>
                  <span className="display-md text-bone lg:col-span-9 group-hover:text-gold-light transition-colors">
                    {post.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band bg-surface">
        <div className="wrap grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="display-lg text-bone">The Briefing</h2>
            <p className="lede mt-6">One insight, one practice, and one good question. Every Monday, free.</p>
          </div>
          <div className="lg:col-span-6">
            <LeadMagnetForm source="briefing-writing" />
          </div>
        </div>
      </section>
    </>
  );
}
