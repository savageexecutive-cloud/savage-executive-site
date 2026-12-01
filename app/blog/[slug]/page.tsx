import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllSlugs } from "@/lib/blog";
import { Reveal } from "@/components/ui/Reveal";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";
import { ShareButtons } from "@/components/ShareButtons";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { PlaybookSlideUp } from "@/components/PlaybookSlideUp";
import { SITE } from "@/lib/constants";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const ogImage = `/api/og?title=${encodeURIComponent(post.title)}&subtitle=${encodeURIComponent(post.excerpt || "")}&type=blog`;

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: ["Steve Smith"],
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          author: {
            "@type": "Person",
            name: "Steve Smith",
            url: `${SITE.url}/about`,
          },
          publisher: {
            "@type": "Organization",
            name: "Savage Executive",
            url: SITE.url,
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${SITE.url}/blog/${slug}`,
          },
          image: `${SITE.url}/api/og?title=${encodeURIComponent(post.title)}&subtitle=${encodeURIComponent(post.excerpt || "")}&type=blog`,
        }}
      />
      {/* Header */}
      <section className="pt-40 pb-12">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Reveal>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-base text-ash hover:text-gold transition-colors mb-8"
            >
              <span>All writing</span>
            </Link>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-base text-gold">
                {post.category}
              </span>
              <span className="text-base text-ash">{post.readTime}</span>
              <span className="text-base text-ash">&middot;</span>
              <time className="text-base text-ash">{formattedDate}</time>
            </div>

            <h1 className="display-lg text-bone">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-4 text-lg text-bone/80 leading-relaxed">
                {post.excerpt}
              </p>
            )}

            <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-base text-bone font-medium">Steve Smith</p>
                  <p className="text-base text-ash">
                    COO and Executive Pastor &middot; Host, The Savage Executive Podcast
                  </p>
                </div>
              </div>
              <ShareButtons slug={slug} title={post.title} />
            </div>
          </Reveal>
        </div>
      </section>

      

      {/* Content */}
      <article className="py-12">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Reveal>
            <div
              className="prose-custom"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </Reveal>
        </div>
      </article>

      {/* Share + CTA */}
      <section className="pb-28">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          {/* Bottom share bar */}
          <Reveal>
            <div className="flex items-center justify-between py-8 border-t border-border/50 mb-12">
              <p className="text-base text-ash italic font-display">
                Found this useful? Share it with a leader who needs it.
              </p>
              <ShareButtons slug={slug} title={post.title} />
            </div>
          </Reveal>
          <Reveal>
            <div className="border-t border-border pt-12">
              <div className="text-left">
                <h2 className="display-md text-bone">
                  Get The Savage Advantage Playbook
                </h2>
                <p className="mt-3 text-bone/80 text-base max-w-lg  leading-relaxed">
                  Five disciplines that separate leaders who sustain from leaders
                  who burn out. Free download.
                </p>
                <div className="mt-6">
                  <LeadMagnetForm variant="hero" source="playbook-blog-cta" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-12 text-left">
              <Button href="/blog" variant="text">
                &larr; Back to all posts
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <PlaybookSlideUp />
    </>
  );
}
