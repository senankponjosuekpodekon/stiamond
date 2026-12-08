import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { OfferPage, type OfferContent } from "@/components/offer-page";
import { withSeo } from "@/lib/seo";

export const runtime = "nodejs";

const meta = {
  "fr": {
    "title": "Création de boutique en ligne au Bénin",
    "description": "Boutique en ligne Shopify, WooCommerce ou WordPress à Cotonou : produits, paiement, livraison, SEO. À partir de 2 500 $, en 2 à 4 semaines."
  },
  "en": {
    "title": "Online store development in Benin",
    "description": "Shopify, WooCommerce or WordPress stores built in Cotonou: products, payment, shipping, SEO. From $2,500, delivered in 2 to 4 weeks."
  }
};

const content: Record<"en" | "fr", OfferContent> = {
  "fr": {
    "title": "Création de boutique en ligne au Bénin",
    "intro": "Stiamond, à Cotonou, crée votre boutique en ligne Shopify, WooCommerce ou WordPress. Vous travaillez directement avec la personne qui la construit.",
    "price": "À partir de 2 500 $",
    "delay": "2 à 4 semaines en général",
    "problemsTitle": "Cette offre est pour vous si",
    "problems": [
      "Vous prenez vos commandes une par une sur WhatsApp ou les réseaux sociaux",
      "Vous voulez présenter vos produits et vos prix à tout moment",
      "Votre boutique actuelle est lente, difficile à gérer ou ne vend pas"
    ],
    "includedTitle": "Ce qui est inclus",
    "included": [
      "Mise en place Shopify, WooCommerce ou WordPress",
      "Design adapté au téléphone",
      "Configuration des paiements, des frais de livraison et des taxes",
      "Référencement des produits et Google Merchant Center",
      "Suivi des ventes et statistiques"
    ],
    "stepsTitle": "Comment ça se passe",
    "steps": [
      {
        "title": "Cadrage",
        "text": "Vos produits, vos clients, vos moyens de paiement et vos zones de livraison."
      },
      {
        "title": "Construction",
        "text": "Choix de la plateforme, design, import des produits et paiements."
      },
      {
        "title": "Mise en ligne",
        "text": "Tests, publication et explications pour gérer la boutique vous-même."
      }
    ],
    "proofTitle": "Expérience",
    "proof": "Plus de 18 boutiques en ligne réalisées.",
    "faqTitle": "Questions fréquentes",
    "faq": [
      {
        "q": "Combien coûte une boutique en ligne au Bénin ?",
        "a": "Chez Stiamond, à partir de 2 500 $. Le prix dépend du catalogue, des paiements, de la livraison et du design."
      },
      {
        "q": "Mes clients pourront-ils payer par mobile money ?",
        "a": "Cela dépend de la plateforme et du prestataire de paiement. Nous le vérifions pendant le cadrage, avant tout engagement."
      },
      {
        "q": "Comment se règle le projet ?",
        "a": "En général 50 % à la commande et 50 % à la livraison, par mobile money ou virement bancaire au Bénin."
      }
    ],
    "cta": "Parler de ma boutique"
  },
  "en": {
    "title": "Online store development in Benin",
    "intro": "Stiamond, based in Cotonou, builds your Shopify, WooCommerce or WordPress store. You work directly with the person who builds it.",
    "price": "From $2,500",
    "delay": "usually 2 to 4 weeks",
    "problemsTitle": "This is for you if",
    "problems": [
      "You take orders one by one on WhatsApp or social media",
      "You want customers to see products and prices at any time",
      "Your current store is slow, hard to manage or not selling"
    ],
    "includedTitle": "What is included",
    "included": [
      "Shopify, WooCommerce or WordPress setup",
      "Mobile-friendly design",
      "Payment, shipping and tax setup",
      "Product SEO and Google Merchant Center",
      "Sales analytics and reporting"
    ],
    "stepsTitle": "How it works",
    "steps": [
      {
        "title": "Scoping",
        "text": "Your products, customers, payment methods and delivery areas."
      },
      {
        "title": "Build",
        "text": "Platform choice, design, product import and payments."
      },
      {
        "title": "Launch",
        "text": "Testing, publication and guidance so you can run the store yourself."
      }
    ],
    "proofTitle": "Experience",
    "proof": "More than 18 online stores built.",
    "faqTitle": "Frequently asked questions",
    "faq": [
      {
        "q": "How much does an online store cost in Benin?",
        "a": "At Stiamond, from $2,500. The price depends on the catalogue, payments, shipping and design."
      },
      {
        "q": "Will my customers be able to pay with mobile money?",
        "a": "It depends on the platform and payment provider. We check this during scoping, before you commit."
      },
      {
        "q": "How is the project paid?",
        "a": "Usually 50% upfront and 50% on delivery, by mobile money or bank transfer in Benin, or Wise internationally."
      }
    ],
    "cta": "Talk about my store"
  }
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return withSeo("/ecommerce-benin", meta[locale]);
}

export default async function EcommerceBeninPage() {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return <OfferPage content={content[locale]} route="/ecommerce-benin" locale={locale} area={["Bénin", "Cotonou"]} />;
}
