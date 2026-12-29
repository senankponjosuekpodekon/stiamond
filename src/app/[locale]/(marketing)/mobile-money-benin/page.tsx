import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { OfferPage, type OfferContent } from "@/components/offer-page";
import { withSeo } from "@/lib/seo";

export const runtime = "nodejs";

const meta = {
  fr: {
    title: "Paiement mobile money sur votre site au Bénin",
    description:
      "Acceptez MTN MoMo et Moov Money sur votre boutique ou votre site, via un agrégateur de paiement comme FedaPay ou Kkiapay. Devis selon votre site, mise en place à Cotonou.",
  },
  en: {
    title: "Mobile money payments on your website in Benin",
    description:
      "Accept MTN MoMo and Moov Money on your store or website through a payment aggregator such as FedaPay or Kkiapay. Quoted per site, set up in Cotonou.",
  },
};

const content: Record<"en" | "fr", OfferContent> = {
  fr: {
    title: "Paiement mobile money sur votre site au Bénin",
    intro:
      "Vos clients paient avec leur téléphone, directement sur votre site. Stiamond, à Cotonou, branche le paiement mobile money sur votre boutique ou votre site existant, avec un agrégateur de paiement comme FedaPay ou Kkiapay.",
    price: "Devis selon votre site",
    delay: "délai précisé au devis",
    problemsTitle: "Cette offre est pour vous si",
    problems: [
      "Vos clients doivent vous envoyer un transfert puis une capture d'écran",
      "Vous perdez des ventes parce que le paiement n'est pas immédiat",
      "Vous ne savez pas quel agrégateur choisir ni comment le brancher",
    ],
    includedTitle: "Ce qui est inclus",
    included: [
      "Choix de l'agrégateur de paiement adapté à votre activité",
      "Branchement sur votre site ou votre boutique",
      "Confirmation automatique des commandes après paiement",
      "Tests avec de vrais paiements avant la mise en ligne",
      "Explications pour suivre vos encaissements",
    ],
    stepsTitle: "Comment ça se passe",
    steps: [
      {
        title: "Cadrage",
        text: "Votre site actuel, vos produits ou services, et les moyens de paiement que vos clients utilisent.",
      },
      {
        title: "Branchement",
        text: "Ouverture du compte chez l'agrégateur, intégration et confirmation automatique des commandes.",
      },
      {
        title: "Tests et mise en ligne",
        text: "Paiements d'essai, vérification des reçus et des notifications, puis publication.",
      },
    ],
    proofTitle: "Expérience",
    proof: "Plus de 18 boutiques en ligne réalisées.",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Quels moyens de paiement mobile money puis-je accepter ?",
        a: "Cela dépend de l'agrégateur choisi et de votre activité. Nous vérifions les réseaux pris en charge, les frais et les conditions d'ouverture du compte pendant le cadrage, avant tout engagement.",
      },
      {
        q: "Combien coûte l'intégration ?",
        a: "Le prix dépend de votre plateforme (boutique, site sur mesure) et de l'agrégateur. Il est précisé dans un devis. L'agrégateur prélève ses propres frais sur chaque paiement.",
      },
      {
        q: "Puis-je aussi accepter les cartes bancaires ?",
        a: "Oui, selon l'agrégateur ou en ajoutant un second moyen de paiement. Nous le décidons ensemble pendant le cadrage.",
      },
    ],
    cta: "Parler de mes paiements",
  },
  en: {
    title: "Mobile money payments on your website in Benin",
    intro:
      "Your customers pay with their phone, right on your site. Stiamond, in Cotonou, connects mobile money payments to your store or existing website using a payment aggregator such as FedaPay or Kkiapay.",
    price: "Quoted per site",
    delay: "timing set in the quote",
    problemsTitle: "This is for you if",
    problems: [
      "Customers have to send a transfer and then a screenshot",
      "You lose sales because payment is not instant",
      "You do not know which aggregator to choose or how to connect it",
    ],
    includedTitle: "What is included",
    included: [
      "Choice of the payment aggregator that fits your business",
      "Connection to your website or store",
      "Automatic order confirmation after payment",
      "Tests with real payments before launch",
      "Guidance to follow your payments",
    ],
    stepsTitle: "How it works",
    steps: [
      {
        title: "Scoping",
        text: "Your current site, your products or services, and the payment methods your customers use.",
      },
      {
        title: "Connection",
        text: "Account opening with the aggregator, integration and automatic order confirmation.",
      },
      {
        title: "Testing and launch",
        text: "Test payments, checking receipts and notifications, then going live.",
      },
    ],
    proofTitle: "Experience",
    proof: "More than 18 online stores built.",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Which mobile money networks can I accept?",
        a: "It depends on the aggregator you choose and your business. We check supported networks, fees and account opening conditions during scoping, before you commit.",
      },
      {
        q: "How much does the integration cost?",
        a: "The price depends on your platform (store or custom site) and the aggregator. It is set in a quote. The aggregator charges its own fee on each payment.",
      },
      {
        q: "Can I also accept bank cards?",
        a: "Yes, depending on the aggregator or by adding a second payment method. We decide together during scoping.",
      },
    ],
    cta: "Talk about my payments",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return withSeo("/mobile-money-benin", meta[locale]);
}

export default async function MobileMoneyBeninPage() {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return (
    <OfferPage
      content={content[locale]}
      route="/mobile-money-benin"
      locale={locale}
      area={["Bénin", "Cotonou"]}
    />
  );
}
