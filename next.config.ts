import type { NextConfig } from "next";

// The workspace is a separate private project. This repository is public, so the curriculum never lives here.
const WORKSPACE = "https://executive-pastor-bootcamp.vercel.app";

// themoneyexecutive.com points at this same Vercel project. On that domain,
// "/" shows the holding page in public/tme/, and every other page sends
// people back to it. The waitlist API and the page's own files still load.
const MONEY_EXECUTIVE_HOST = [
  { type: "host" as const, value: "(?:www\\.)?themoneyexecutive\\.com" },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/services", destination: "/bootcamp", permanent: true },
      {
        source: "/:path((?!tme/|api/money-executive-waitlist|_next/|favicon\\.ico$).+)",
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
