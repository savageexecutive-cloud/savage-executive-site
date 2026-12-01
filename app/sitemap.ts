import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SITE } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/briefing", "/podcast", "/scorecard", "/blog", "/about", "/speaking"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}` })),
    ...getAllPosts().map((p) => ({
      url: `${SITE.url}/blog/${p.slug}`,
      lastModified: p.date,
    })),
  ];
}
