import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { OfferPage, type OfferContent } from "@/components/offer-page";
import { withSeo } from "@/lib/seo";

export const runtime = "nodejs";

const meta = {
  fr: {
    title: "Audit Express : site, SEO et conversion",
    description:
      "Audit de votre site, de son référencement et de sa conversion, avec un plan d'action priorisé et un point de 30 minutes. 500 $, en 5 à 7 jours.",
  },
  en: {
    title: "Audit Express: website, SEO and conversion",
    description:
      "An audit of your website, its search visibility and its conversion, with a prioritized action plan and a 30-minute review call. $500, in 5 to 7 days.",
  },
};

const content: Record<"en" | "fr", OfferContent> = {
  fr: {
    title: "Audit Express : site, SEO et conversion",
    intro:
      "Un audit de votre site pour savoir ce qui freine vos visiteurs et votre visibilité, avec un plan d'action concret. Vous travaillez directement avec la personne qui réalise l'audit.",
    price: "500 $",
    delay: "5 à 7 jours",
    problemsTitle: "Cet audit est pour vous si",
    problems: [
      "Votre site reçoit des visites mais peu de demandes",
      "Vous ne savez pas pourquoi il apparaît peu dans Google",
      "Vous voulez savoir quoi corriger en premier avant d'investir davantage",
    ],
    includedTitle: "Ce qui est inclus",
    included: [
      "Audit complet du site",
      "Analyse du référencement (SEO) et de la vitesse",
      "Repérage des points où les visiteurs abandonnent",
      "Plan d'action priorisé",
      "Un point de 30 minutes pour le présenter",
    ],
    stepsTitle: "Comment ça se passe",
    steps: [
      { title: "Demande", text: "Vous nous écrivez avec l'adresse de votre site et votre objectif." },
      { title: "Audit", text: "Analyse de votre site, puis rédaction du plan d'action, en 5 à 7 jours." },
      { title: "Restitution", text: "Un point de 30 minutes pour présenter les constats et les priorités. Les appels se prennent sur rendez-vous." },
    ],
    proofTitle: "Et après l'audit",
    proof:
      "Le plan vous appartient : vous pouvez corriger les points vous-même, avec votre équipe, ou avec nous.",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Combien coûte l'audit ?",
        a: "500 $, pour un audit de site, de référencement et de conversion avec un plan d'action priorisé.",
      },
      {
        q: "Combien de temps faut-il ?",
        a: "En général 5 à 7 jours.",
      },
      {
        q: "L'audit comprend-il les corrections ?",
        a: "Non. Il livre un plan d'action priorisé. Les corrections font l'objet d'un échange séparé si vous le souhaitez.",
      },
    ],
    cta: "Demander un audit",
  },
  en: {
    title: "Audit Express: website, SEO and conversion",
    intro:
      "An audit of your website to find what holds back your visitors and your search visibility, with a concrete action plan. You work directly with the person who carries out the audit.",
    price: "$500",
    delay: "5 to 7 days",
    problemsTitle: "This audit is for you if",
    problems: [
      "Your site gets visits but few enquiries",
      "You don't know why it barely shows up in Google",
      "You want to know what to fix first before investing more",
    ],
    includedTitle: "What is included",
    included: [
      "Full site audit",
      "SEO and speed analysis",
      "Conversion bottlenecks",
      "Prioritized action plan",
      "A 30-minute review call",
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Request", text: "You write to us with your site address and your goal." },
      { title: "Audit", text: "We analyse your site, then write the action plan, in 5 to 7 days." },
      { title: "Review", text: "A 30-minute call to present the findings and priorities. Calls are by appointment." },
    ],
    proofTitle: "After the audit",
    proof:
      "The plan is yours: you can fix the points yourself, with your team, or with us.",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "How much does the audit cost?",
        a: "$500, for a website, SEO and conversion audit with a prioritized action plan.",
      },
      {
        q: "How long does it take?",
        a: "Usually 5 to 7 days.",
      },
      {
        q: "Does the audit include the fixes?",
        a: "No. It delivers a prioritized action plan. Fixes are discussed separately if you want them.",
      },
    ],
    cta: "Request an audit",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return withSeo("/audit-express", meta[locale]);
}

export default async function AuditExpressPage() {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return (
    <OfferPage
      content={content[locale]}
      route="/audit-express"
      locale={locale}
      area={["Benin", "France", "Europe", "United States", "United Arab Emirates"]}
    />
  );
}
