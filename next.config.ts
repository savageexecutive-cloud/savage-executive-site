import type { NextConfig } from "next";

// The workspace is a separate private project. This repository is public, so the curriculum never lives here.
const WORKSPACE = "https://executive-pastor-bootcamp.vercel.app";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/services", destination: "/bootcamp", permanent: true }];
  },
  async rewrites() {
    return [
      { source: "/workspace", destination: `${WORKSPACE}/workspace` },
      { source: "/workspace/:path*", destination: `${WORKSPACE}/workspace/:path*` },
    ];
  },
};

export default nextConfig;
