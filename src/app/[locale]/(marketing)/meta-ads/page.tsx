import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { OfferPage } from "@/components/offer-page";
import { marketingContent, marketingMeta, marketingRoute } from "@/lib/marketing-offers";
import { withSeo } from "@/lib/seo";

export const runtime = "nodejs";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return withSeo(marketingRoute("meta"), marketingMeta("meta", locale));
}

export default async function Page() {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return (
    <OfferPage
      content={marketingContent("meta", locale)}
      route={marketingRoute("meta")}
      locale={locale}
      area={["BJ", "FR", "BE", "CH", "CA", "Worldwide"]}
    />
  );
}
