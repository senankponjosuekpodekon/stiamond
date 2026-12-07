import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://stiamond.net";
  const locales = ["en", "fr"] as const;

  const routes = [
    "",
    "/company",
    "/company/team",
    "/solutions",
    "/solutions/software",
    "/solutions/ai",
    "/solutions/cloud",
    "/solutions/creative",
    "/solutions/growth",
    "/solutions/automation",
    "/products",
    "/industries",
    "/industries/ecommerce",
    "/pricing",
    "/contact",
    "/faq",
    "/docs",
    "/blog",
    "/case-studies",
    "/mentorship",
    "/privacy",
    "/terms",
    "/security",
    "/cookie-policy",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    for (const locale of locales) {
      const prefix = locale === "en" ? "" : "/fr";
      const url = `${baseUrl}${prefix}${route}`;

      const alternates: Record<string, string> = {
        en: `${baseUrl}${route}`,
        fr: `${baseUrl}/fr${route}`,
        "x-default": `${baseUrl}${route}`,
      };

      entries.push({
        url,
        alternates: { languages: alternates },
      });
    }
  }

  // Blog posts exist in one language each.
  for (const post of getAllPosts()) {
    entries.push({
      url: `${baseUrl}${post.lang === "fr" ? "/fr" : ""}/blog/${post.slug}`,
      lastModified: new Date(post.date),
    });
  }

  entries.push({ url: `${baseUrl}/developers` });

  return entries;
}
