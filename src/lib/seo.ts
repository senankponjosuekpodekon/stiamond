import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import en from "../../messages/en.json";
import fr from "../../messages/fr.json";

const messagesMap = { en, fr };

type Locale = "en" | "fr";

export async function generatePageMetadata(
  namespace: string
): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const meta = (messagesMap[locale] as Record<string, unknown>).metadata as Record<string, { title: string; description: string; keywords?: string[] }>;
  const page = meta[namespace];

  const routeMap: Record<string, string> = {
    home: "",
    solutions: "/solutions",
    solutionsAi: "/solutions/ai",
    solutionsCloud: "/solutions/cloud",
    solutionsGrowth: "/solutions/growth",
    solutionsSoftware: "/solutions/software",
    products: "/products",
    industries: "/industries",
    pricing: "/pricing",
    company: "/company",
    contact: "/contact",
    caseStudies: "/case-studies",
    clientPortal: "/client-portal",
    blog: "/blog",
    privacy: "/privacy",
    terms: "/terms",
    security: "/security",
    docs: "/docs",
    developers: "/developers",
    faq: "/faq",
    automation: "/solutions/automation",
    creative: "/solutions/creative",
    mentorship: "/mentorship",
  };

  const route = routeMap[namespace] ?? "";

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      languages: {
        en: `https://stiamond.net${route}`,
        fr: `https://stiamond.net/fr${route}`,
        "x-default": `https://stiamond.net${route}`,
      },
    },
    openGraph: {
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: [locale === "fr" ? "en_US" : "fr_FR"],
      title: page.title,
      description: page.description,
    },
  };
}

export const SITE_URL = "https://stiamond.net";

export function localeUrl(route: string, locale: string): string {
  return `${SITE_URL}${locale === "fr" ? "/fr" : ""}${route}`;
}

// Adds canonical, hreflang, Open Graph and Twitter tags for one page.
// `languages: false` is for pages that exist in a single language.
export async function withSeo(
  route: string,
  meta: Metadata,
  { languages = true, locale: forced }: { languages?: boolean; locale?: Locale } = {}
): Promise<Metadata> {
  const locale = forced ?? ((await getLocale()) as Locale);
  const url = localeUrl(route, locale);
  // The root layout template already appends the brand name.
  const raw = typeof meta.title === "string" ? meta.title : "";
  const title = raw.replace(/\s*[|—]\s*Stiamond( Digital)?$/, "");
  const fullTitle = title.startsWith("Stiamond") ? title : `${title} — Stiamond Digital`;
  const description = meta.description ?? undefined;
  const image = { url: "/opengraph-image.png", alt: "Stiamond Digital" };

  return {
    ...meta,
    title: { absolute: fullTitle },
    alternates: {
      canonical: url,
      ...(languages && {
        languages: {
          en: localeUrl(route, "en"),
          fr: localeUrl(route, "fr"),
          "x-default": localeUrl(route, "en"),
        },
      }),
    },
    openGraph: {
      type: "website",
      siteName: "Stiamond Digital",
      url,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
