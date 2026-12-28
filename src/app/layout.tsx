export const runtime = "nodejs";
import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import { getLocale, getTranslations } from "next-intl/server";
import { AnalyticsProvider } from "@/components/analytics";
import { CookieBanner } from "@/components/cookie-banner";
import { Providers } from "@/components/providers";
import { Tracking } from "@/components/tracking";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "metadata.site" });
  const title = t("title");
  const description = t("description");
  const ogLocale = locale === "fr" ? "fr_FR" : "en_US";
  const altLocale = locale === "fr" ? "en_US" : "fr_FR";

  return {
    metadataBase: new URL("https://stiamond.net"),
    verification: {
      google: "x1LHfAoFnYnfk2a8WETx3nd37_MJr9b0c5V-BL60fH8",
    },
    title: {
      default: title,
      template: `%s — Stiamond Digital`,
    },
    description,
    keywords: [
      "AI engineering",
      "software development",
      "cloud infrastructure",
      "automation",
      "digital growth",
      "Stiamond",
      "Stiamond Digital",
      "ingénierie IA",
      "développement logiciel",
      "infrastructure cloud",
      "croissance digitale",
    ],
    authors: [{ name: "Stiamond Digital" }],
    creator: "Stiamond Digital",
    openGraph: {
      type: "website",
      locale: ogLocale,
      alternateLocale: [altLocale],
      siteName: "Stiamond Digital",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://stiamond.net/#organization",
  name: "Stiamond Digital",
  alternateName: "Stiamond",
  url: "https://stiamond.net",
  logo: "https://stiamond.net/logo.png",
  email: "hello@stiamond.net",
  founder: {
    "@type": "Person",
    "@id": "https://stiamond.net/#founder",
    name: "Senankpon Josué Kpodekon",
    alternateName: "Josué Kpodekon",
    url: "https://stiamond.net/company/team",
    sameAs: [
      "https://www.linkedin.com/in/senankpon-josue-kpodekon/",
      "https://github.com/senankponjosuekpodekon",
    ],
  },
  knowsAbout: ["Web development", "E-commerce", "AI automation", "n8n", "SEO", "Digital advertising", "Cloud infrastructure"],
  sameAs: ["https://github.com/senankponjosuekpodekon"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cotonou",
    addressCountry: "BJ",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+2290162937964",
    areaServed: ["BJ", "Worldwide"],
    availableLanguage: ["English", "French"],
    // Monday to Friday, 9:30-16:00 (GMT+1, Cotonou)
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:30",
      closes: "16:00",
    },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Software Engineering",
          description: "Custom software, web platforms, and SaaS products.",
          url: "https://stiamond.net/solutions/software",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Engineering",
          description: "LLM integration, RAG, and AI agents.",
          url: "https://stiamond.net/solutions/ai",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cloud Infrastructure",
          description: "Scalable cloud architecture, DevOps, and CI/CD.",
          url: "https://stiamond.net/solutions/cloud",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Growth Systems",
          description: "SEO, content, marketing automation, and ads.",
          url: "https://stiamond.net/solutions/growth",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Automation",
          description: "Workflow automation and n8n AI agents.",
          url: "https://stiamond.net/solutions/automation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Creative & Content",
          description: "Ad creatives, short videos, and content strategy.",
          url: "https://stiamond.net/solutions/creative",
        },
      },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Stiamond Digital",
  alternateName: "Stiamond",
  url: "https://stiamond.net",
};

const themeScript = `
(function() {
  const theme = localStorage.getItem('stiamond-theme');
  const system = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (theme === 'dark' || (!theme && system)) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className={cn("font-sans antialiased")} suppressHydrationWarning>
        <Providers>
          <AnalyticsProvider>
            {children}
          </AnalyticsProvider>
        </Providers>
        <CookieBanner locale={locale} />
        <Tracking />
      </body>
    </html>
  );
}
