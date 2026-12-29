import { Check } from "lucide-react";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { localeUrl, SITE_URL } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedLinks } from "@/components/related-links";

export type OfferContent = {
  title: string;
  intro: string;
  price: string;
  delay: string;
  problemsTitle: string;
  problems: string[];
  includedTitle: string;
  included: string[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  proofTitle: string;
  proof: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  cta: string;
  // Optional richer layout (used by the n8n page)
  heading?: string; // h1 when longer than the service name
  crumb?: string; // breadcrumb label
  secondaryCta?: { label: string; href: string };
  sections?: { title: string; intro?: string; items: { title?: string; text: string }[] }[];
  pricing?: { title: string; headers: string[]; rows: string[][]; note?: string };
  closing?: { title: string; text: string };
  offers?: { name: string; price: string }[]; // USD "from" prices for structured data
};

const jsonLd = (data: object) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});

export function OfferPage({
  content: c,
  route,
  locale,
  area,
}: {
  content: OfferContent;
  route: string;
  locale: string;
  area: string[];
}) {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.title,
    description: c.intro,
    url: localeUrl(route, locale),
    areaServed: area,
    provider: { "@id": `${SITE_URL}/#organization` },
    ...(c.offers && {
      offers: c.offers.map((o) => ({
        "@type": "Offer",
        name: o.name,
        priceCurrency: "USD",
        priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD", price: o.price, minPrice: o.price },
      })),
    }),
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section className="py-20 md:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(service)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faq)} />
      <Container>
        <div className="mx-auto max-w-3xl space-y-14">
          <Breadcrumbs
            locale={locale}
            items={[
              { name: locale === "fr" ? "Accueil" : "Home", href: "/" },
              { name: c.crumb ?? c.title, href: route },
            ]}
          />
          <header className="space-y-6">
            <h1 className="text-h1">{c.heading ?? c.title}</h1>
            <p className="text-body text-muted-foreground">{c.intro}</p>
            <p className="text-body font-semibold">{c.price} · {c.delay}</p>
            <Button asChild size="lg">
              <Link href="/contact">{c.cta}</Link>
            </Button>
            {c.secondaryCta && (
              <Link href={c.secondaryCta.href} className="ml-4 text-primary hover:underline">
                {c.secondaryCta.label}
              </Link>
            )}
          </header>

          {[
            [c.problemsTitle, c.problems],
            [c.includedTitle, c.included],
          ].map(([title, items]) => (
            <div key={title as string}>
              <h2 className="text-h3">{title}</h2>
              <ul className="mt-6 space-y-3">
                {(items as string[]).map((item) => (
                  <li key={item} className="flex gap-3 text-body">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {c.sections?.map((sec) => (
            <div key={sec.title}>
              <h2 className="text-h3">{sec.title}</h2>
              {sec.intro && <p className="mt-4 text-body text-muted-foreground">{sec.intro}</p>}
              <div className="mt-6 space-y-5">
                {sec.items.map((it) => (
                  <div key={it.title ?? it.text}>
                    {it.title && <h3 className="text-h5 font-semibold">{it.title}</h3>}
                    <p className={it.title ? "mt-1 text-body text-muted-foreground" : "text-body"}>{it.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {c.pricing && (
            <div>
              <h2 className="text-h3">{c.pricing.title}</h2>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-body-sm">
                  <thead>
                    <tr className="border-b border-border">
                      {c.pricing.headers.map((h) => (
                        <th key={h} className="py-2 pr-4 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {c.pricing.rows.map((row) => (
                      <tr key={row[0]} className="border-b border-border align-top">
                        {row.map((cell, i) => (
                          <td key={i} className={i === 0 ? "py-3 pr-4 font-medium" : "py-3 pr-4 text-muted-foreground"}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {c.pricing.note && <p className="mt-4 text-body-sm text-muted-foreground">{c.pricing.note}</p>}
            </div>
          )}

          <div>
            <h2 className="text-h3">{c.stepsTitle}</h2>
            <ol className="mt-6 space-y-5">
              {c.steps.map((step, i) => (
                <li key={step.title}>
                  <h3 className="text-h5 font-semibold">{i + 1}. {step.title}</h3>
                  <p className="mt-1 text-body text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-h3">{c.proofTitle}</h2>
            <p className="mt-4 text-body">{c.proof}</p>
          </div>

          <div>
            <h2 className="text-h3">{c.faqTitle}</h2>
            <dl className="mt-6 space-y-6">
              {c.faq.map(({ q, a }) => (
                <div key={q}>
                  <dt className="text-h5 font-semibold">{q}</dt>
                  <dd className="mt-2 text-body text-muted-foreground">{a}</dd>
                </div>
              ))}
            </dl>
          </div>

          {c.closing && (
            <div>
              <h2 className="text-h3">{c.closing.title}</h2>
              <p className="mt-4 text-body text-muted-foreground">{c.closing.text}</p>
            </div>
          )}
          <Button asChild size="lg">
            <Link href="/contact">{c.cta}</Link>
          </Button>

          <RelatedLinks lang={locale === "fr" ? "fr" : "en"} excludeHref={route} />
        </div>
      </Container>
    </section>
  );
}
