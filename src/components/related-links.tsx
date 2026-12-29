import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

type Lang = "en" | "fr";

const OFFERS: Record<Lang, { href: string; label: string }[]> = {
  en: [
    { href: "/ecommerce-benin", label: "Online store in Benin" },
    { href: "/n8n-automation", label: "n8n automation and AI agents" },
    { href: "/mobile-money-benin", label: "Mobile money payments in Benin" },
    { href: "/meta-ads", label: "Facebook and Instagram ads" },
    { href: "/google-ads", label: "Google Ads" },
  ],
  fr: [
    { href: "/ecommerce-benin", label: "Boutique en ligne au Bénin" },
    { href: "/n8n-automation", label: "Automatisation n8n et agents IA" },
    { href: "/mobile-money-benin", label: "Paiement mobile money au Bénin" },
    { href: "/meta-ads", label: "Publicité Facebook et Instagram" },
    { href: "/google-ads", label: "Google Ads" },
  ],
};

const TEXT: Record<Lang, { offers: string; articles: string; more: string }> = {
  en: { offers: "Our services", articles: "Related articles", more: "Explore" },
  fr: { offers: "Nos offres", articles: "Articles liés", more: "À découvrir" },
};

const EXTRA: Record<Lang, { href: string; label: string }[]> = {
  en: [
    { href: "/pricing", label: "Pricing" },
    { href: "/case-studies", label: "Case studies" },
    { href: "/contact", label: "Contact" },
  ],
  fr: [
    { href: "/pricing", label: "Tarifs" },
    { href: "/case-studies", label: "Études de cas" },
    { href: "/contact", label: "Contact" },
  ],
};

/**
 * Internal links block: offers, other articles in the same language, key pages.
 * `exclude` hides the current page (offer slug or post slug).
 */
export function RelatedLinks({
  lang,
  excludeHref,
  excludeSlug,
}: {
  lang: Lang;
  excludeHref?: string;
  excludeSlug?: string;
}) {
  const t = TEXT[lang];
  // Plain links with the language prefix written out: the default language has no prefix,
  // so no redirect is triggered (a /en/... link would 307 to /...).
  const url = (href: string) => (lang === "fr" ? `/fr${href}` : href);
  const offers = OFFERS[lang].filter((o) => o.href !== excludeHref);
  const extra = EXTRA[lang].filter((o) => o.href !== excludeHref);
  const posts = getAllPosts()
    .filter((p) => p.lang === lang && p.slug !== excludeSlug)
    .slice(0, 3);

  return (
    <nav aria-label={t.more} className="mt-16 grid gap-10 border-t border-border pt-10 md:grid-cols-3">
      {offers.length > 0 && (
        <div>
          <h2 className="text-h5 font-semibold">{t.offers}</h2>
          <ul className="mt-4 space-y-2">
            {offers.map((o) => (
              <li key={o.href}>
                <Link href={url(o.href)} className="text-primary hover:underline">{o.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {posts.length > 0 && (
        <div>
          <h2 className="text-h5 font-semibold">{t.articles}</h2>
          <ul className="mt-4 space-y-2">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={url(`/blog/${p.slug}`)} className="text-primary hover:underline">{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div>
        <h2 className="text-h5 font-semibold">{t.more}</h2>
        <ul className="mt-4 space-y-2">
          {extra.map((o) => (
            <li key={o.href}>
              <Link href={url(o.href)} className="text-primary hover:underline">{o.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
