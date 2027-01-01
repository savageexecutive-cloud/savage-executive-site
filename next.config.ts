import type { NextConfig } from "next";

// The workspace is a separate private project. This repository is public, so the curriculum never lives here.
const WORKSPACE = "https://executive-pastor-bootcamp.vercel.app";

// themoneyexecutive.com points at this same Vercel project. On that domain,
// "/" shows the landing page in public/tme/, and every other page sends
// people back to it. The waitlist API and the page's own files still load.
// On savageexecutive.com the same page is at /the-money-executive, which the
// nav and footer link to.
const MONEY_EXECUTIVE_HOST = [
  { type: "host" as const, value: "(?:www\\.)?themoneyexecutive\\.com" },
];

const nextConfig: NextConfig = {
  async headers() {
    // Keep the waitlist gift out of search results.
    return [
      { source: "/tme/the-3-million-check.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/the-3-million-check.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      // Leader gifts: shown only after a pastor or employer signs up.
      { source: "/tme/the-money-health-of-your-church.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/tme/what-money-stress-costs-your-company.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/services", destination: "/bootcamp", permanent: true },
      // Short addresses people can type after a Short or TikTok, where links
      // can't be clicked. Each lands on its page tagged src=shorts, so the
      // signup's source is saved in Kit. Listed before the catch-all below.
      ...[
        ["/pastors", "/churches?src=shorts"],
        ["/pastor", "/churches?src=shorts"],
        ["/church", "/churches?src=shorts"],
        ["/business", "/employers?src=shorts"],
        ["/employer", "/employers?src=shorts"],
        ["/check", "/?src=shorts"],
      ].map(([source, destination]) => ({
        source,
        has: MONEY_EXECUTIVE_HOST,
        destination,
        permanent: false,
      })),
      {
        source: "/:path((?!tme/|api/money-executive-waitlist|_next/|favicon\\.ico$|the-3-million-check\\.pdf$|churches$|employers$).+)",
        has: MONEY_EXECUTIVE_HOST,
        destination: "/",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: MONEY_EXECUTIVE_HOST, destination: "/tme/index.html" },
        { source: "/favicon.ico", has: MONEY_EXECUTIVE_HOST, destination: "/tme/tme-favicon-32.png" },
        // Waitlist gift. The link goes out only in the Kit welcome email.
        { source: "/the-3-million-check.pdf", has: MONEY_EXECUTIVE_HOST, destination: "/tme/the-3-million-check.pdf" },
        { source: "/the-money-executive", destination: "/tme/index.html" },
        // Leader pages: pastors and employers, each with its own Kit tag.
        { source: "/churches", has: MONEY_EXECUTIVE_HOST, destination: "/tme/churches.html" },
        { source: "/employers", has: MONEY_EXECUTIVE_HOST, destination: "/tme/employers.html" },
        { source: "/the-money-executive/churches", destination: "/tme/churches.html" },
        { source: "/the-money-executive/employers", destination: "/tme/employers.html" },
      ],
      afterFiles: [
        { source: "/workspace", destination: `${WORKSPACE}/workspace` },
        { source: "/workspace/:path*", destination: `${WORKSPACE}/workspace/:path*` },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
