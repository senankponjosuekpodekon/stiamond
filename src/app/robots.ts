import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin", "/app/", "/dashboard", "/messages/"],
    },
    sitemap: "https://stiamond.net/sitemap.xml",
  };
}
