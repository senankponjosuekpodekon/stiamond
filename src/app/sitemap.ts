import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { db } from "@/lib/db";
import { blogPosts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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
    "/partners",
    "/ecommerce-benin",
    "/n8n-automation",
    "/mobile-money-benin",
    "/meta-ads",
    "/google-ads",
    "/tiktok-ads",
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

  // Posts written in the admin. Read when the site is built.
  if (process.env.DATABASE_URL) {
    try {
      const rows = await db
        .select({ slug: blogPosts.slug, updatedAt: blogPosts.updatedAt })
        .from(blogPosts)
        .where(eq(blogPosts.status, "published"));
      const known = new Set(getAllPosts().map((p) => p.slug));
      for (const row of rows) {
        if (!known.has(row.slug)) {
          entries.push({ url: `${baseUrl}/blog/${row.slug}`, lastModified: row.updatedAt });
        }
      }
    } catch {
      // Database unavailable during build: keep the file-based entries.
    }
  }

  return entries;
}
