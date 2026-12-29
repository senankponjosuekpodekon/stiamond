import type { OfferContent } from "@/components/offer-page";

export type Channel = "meta" | "google" | "tiktok";
type Lang = "en" | "fr";

const ROUTES: Record<Channel, string> = {
  meta: "/meta-ads",
  google: "/google-ads",
  tiktok: "/tiktok-ads",
};
export const marketingRoute = (c: Channel) => ROUTES[c];

type Params = {
  name: string; // channel name shown in text
  title: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  problems: string[];
  extra: string[]; // channel-specific included items
  faqChannel: { q: string; a: string };
};

const P: Record<Channel, Record<Lang, Params>> = {
  meta: {
    en: {
      name: "Facebook and Instagram",
      title: "Facebook and Instagram advertising (Meta Ads)",
      seoTitle: "Meta Ads Freelance – Facebook & Instagram Advertising | Stiamond",
      seoDescription:
        "Freelance Meta Ads manager: Facebook and Instagram campaigns with proper tracking, set up and managed monthly. From $1,500/month, ad spend paid separately.",
      intro:
        "I set up and run Facebook and Instagram campaigns for online stores and lead generation. You work directly with me, from the first campaign structure to the weekly reports.",
      problems: [
        "You boost posts but cannot tell which ads bring customers",
        "Your ad account is set up but the tracking is missing or incomplete",
        "You want someone to manage campaigns without hiring an agency",
      ],
      extra: ["Meta campaign structure and audiences", "Conversion tracking set up on your site", "Ad creatives briefed and tested"],
      faqChannel: {
        q: "Who pays for the ads themselves?",
        a: "The ad budget is paid directly to Meta from your own ad account, so you keep control. The management fee is separate.",
      },
    },
    fr: {
      name: "Facebook et Instagram",
      title: "Publicité Facebook et Instagram (Meta Ads)",
      seoTitle: "Freelance Meta Ads – Publicité Facebook et Instagram | Stiamond",
      seoDescription:
        "Freelance Meta Ads : campagnes Facebook et Instagram avec un vrai suivi, mises en place et gérées chaque mois. À partir de 1 500 $/mois, budget publicitaire en plus.",
      intro:
        "Je mets en place et pilote vos campagnes Facebook et Instagram pour votre boutique en ligne ou la génération de demandes. Vous travaillez directement avec moi, de la structure des campagnes aux rapports hebdomadaires.",
      problems: [
        "Vous boostez des publications mais ne savez pas quelles publicités amènent des clients",
        "Votre compte publicitaire existe mais le suivi des conversions manque ou est incomplet",
        "Vous voulez quelqu'un pour gérer vos campagnes sans engager une agence",
      ],
      extra: ["Structure des campagnes Meta et audiences", "Suivi des conversions installé sur votre site", "Visuels publicitaires cadrés et testés"],
      faqChannel: {
        q: "Qui paie les publicités elles-mêmes ?",
        a: "Le budget publicitaire est payé directement à Meta depuis votre propre compte publicitaire, pour que vous gardiez le contrôle. Les honoraires de gestion sont séparés.",
      },
    },
  },
  google: {
    en: {
      name: "Google Ads and Google Shopping",
      title: "Google Ads and Google Shopping management",
      seoTitle: "Google Ads Consultant & Shopping Campaigns | Stiamond",
      seoDescription:
        "Freelance Google Ads consultant: search and Shopping campaigns with Merchant Center and conversion tracking, managed monthly. From $1,500/month, ad spend separate.",
      intro:
        "I set up and manage Google Ads search campaigns and, for online stores, Google Shopping with Merchant Center. You get one person who handles the account, the product feed and the tracking.",
      problems: [
        "Your Google Ads spend goes up but the number of customers does not",
        "Your products are not showing in Google Shopping or your Merchant Center account has errors",
        "You do not know which keywords and ads actually bring enquiries",
      ],
      extra: ["Search campaign structure and keyword selection", "Google Merchant Center and product feed for online stores", "Conversion tracking set up on your site"],
      faqChannel: {
        q: "Do I need Merchant Center?",
        a: "Only for Google Shopping, which suits online stores. Lead generation businesses usually start with search campaigns.",
      },
    },
    fr: {
      name: "Google Ads et Google Shopping",
      title: "Gestion Google Ads et Google Shopping",
      seoTitle: "Consultant Google Ads – Campagnes Search et Shopping | Stiamond",
      seoDescription:
        "Consultant Google Ads freelance : campagnes Search et Shopping avec Merchant Center et suivi des conversions, gérées chaque mois. À partir de 1 500 $/mois, budget en plus.",
      intro:
        "Je mets en place et gère vos campagnes Google Ads (Search) et, pour les boutiques en ligne, Google Shopping avec Merchant Center. Une seule personne s'occupe du compte, du flux produits et du suivi.",
      problems: [
        "Vos dépenses Google Ads augmentent mais pas le nombre de clients",
        "Vos produits n'apparaissent pas dans Google Shopping ou votre compte Merchant Center affiche des erreurs",
        "Vous ne savez pas quels mots-clés et quelles annonces apportent réellement des demandes",
      ],
      extra: ["Structure des campagnes Search et choix des mots-clés", "Google Merchant Center et flux produits pour les boutiques", "Suivi des conversions installé sur votre site"],
      faqChannel: {
        q: "Ai-je besoin de Merchant Center ?",
        a: "Seulement pour Google Shopping, qui convient aux boutiques en ligne. Les activités de services commencent en général par des campagnes Search.",
      },
    },
  },
  tiktok: {
    en: {
      name: "TikTok",
      title: "TikTok advertising",
      seoTitle: "TikTok Ads Freelance – Campaign Setup & Management | Stiamond",
      seoDescription:
        "Freelance TikTok Ads manager: campaign setup, short-form creatives and tracking, managed monthly. From $1,500/month, ad spend paid separately.",
      intro:
        "I set up and manage TikTok advertising campaigns, from the creative brief for short videos to the tracking of results. One person handles the campaigns and the creative direction.",
      problems: [
        "You want to reach younger customers but do not know where to start on TikTok",
        "Your videos get views but no enquiries or sales",
        "You need short-form creatives and the campaign managed by the same person",
      ],
      extra: ["TikTok campaign structure and audiences", "Short-form creative briefs and testing", "Conversion tracking set up on your site"],
      faqChannel: {
        q: "Do I need to be on TikTok already?",
        a: "No. We start by defining the audience and the creative approach, then build the account and the first campaigns.",
      },
    },
    fr: {
      name: "TikTok",
      title: "Publicité TikTok",
      seoTitle: "Freelance TikTok Ads – Mise en place et gestion | Stiamond",
      seoDescription:
        "Freelance TikTok Ads : mise en place des campagnes, vidéos courtes et suivi, gérées chaque mois. À partir de 1 500 $/mois, budget publicitaire en plus.",
      intro:
        "Je mets en place et pilote vos campagnes publicitaires TikTok, du brief des vidéos courtes au suivi des résultats. Une seule personne gère les campagnes et la direction créative.",
      problems: [
        "Vous voulez toucher une clientèle plus jeune mais ne savez pas par où commencer sur TikTok",
        "Vos vidéos font des vues mais pas de demandes ni de ventes",
        "Vous voulez que les vidéos courtes et la campagne soient gérées par la même personne",
      ],
      extra: ["Structure des campagnes TikTok et audiences", "Briefs de vidéos courtes et tests", "Suivi des conversions installé sur votre site"],
      faqChannel: {
        q: "Dois-je déjà être présent sur TikTok ?",
        a: "Non. Nous commençons par définir l'audience et l'approche créative, puis nous construisons le compte et les premières campagnes.",
      },
    },
  },
};

const COMMON: Record<Lang, Omit<OfferContent, "title" | "intro" | "problems" | "faq"> & { faqCommon: { q: string; a: string }[]; includedBase: string[] }> = {
  en: {
    price: "From $1,500 per month",
    delay: "setup and management, ad spend separate",
    problemsTitle: "This is for you if",
    includedTitle: "What is included",
    included: [],
    includedBase: ["Setup and monthly management", "Weekly optimization", "A reporting dashboard"],
    stepsTitle: "How it works",
    steps: [
      { title: "Audit and goals", text: "We look at your offer, your site and your current ads, and set a target." },
      { title: "Setup", text: "Account structure, tracking and the first campaigns go live." },
      { title: "Optimize and report", text: "Weekly adjustments and a simple report: what was done, what it cost, what it brought." },
    ],
    proofTitle: "Experience",
    proof: "69+ ad campaigns managed across Meta, Google and TikTok.",
    faqTitle: "Frequently asked questions",
    faqCommon: [
      { q: "How much does it cost?", a: "Campaign Management starts at $1,500 per month and covers setup and monthly management of Meta, Google and TikTok campaigns. The ad budget is separate." },
      { q: "How long before I see results?", a: "Tracking and first campaigns usually run within the first weeks. Results depend on your offer, budget and market, so we review them with data every week." },
    ],
    cta: "Talk about my campaigns",
  },
  fr: {
    price: "À partir de 1 500 $ par mois",
    delay: "mise en place et gestion, budget publicitaire en plus",
    problemsTitle: "Cette offre est pour vous si",
    includedTitle: "Ce qui est inclus",
    included: [],
    includedBase: ["Mise en place et gestion mensuelle", "Optimisation chaque semaine", "Un tableau de bord de suivi"],
    stepsTitle: "Comment ça se passe",
    steps: [
      { title: "Audit et objectifs", text: "Nous regardons votre offre, votre site et vos publicités actuelles, puis fixons un objectif." },
      { title: "Mise en place", text: "Structure du compte, suivi et premières campagnes mises en ligne." },
      { title: "Optimiser et rendre compte", text: "Ajustements chaque semaine et rapport simple : ce qui a été fait, ce que cela a coûté, ce que cela a apporté." },
    ],
    proofTitle: "Expérience",
    proof: "Plus de 69 campagnes publicitaires gérées sur Meta, Google et TikTok.",
    faqTitle: "Questions fréquentes",
    faqCommon: [
      { q: "Combien ça coûte ?", a: "La gestion de campagnes démarre à 1 500 $ par mois et couvre la mise en place et la gestion mensuelle des campagnes Meta, Google et TikTok. Le budget publicitaire est en plus." },
      { q: "Au bout de combien de temps voit-on des résultats ?", a: "Le suivi et les premières campagnes tournent en général dès les premières semaines. Les résultats dépendent de votre offre, de votre budget et de votre marché : nous les examinons chaque semaine avec des données." },
    ],
    cta: "Parler de mes campagnes",
  },
};

export function marketingMeta(channel: Channel, lang: Lang) {
  const p = P[channel][lang];
  return { title: p.seoTitle, description: p.seoDescription };
}

export function marketingContent(channel: Channel, lang: Lang): OfferContent {
  const p = P[channel][lang];
  const c = COMMON[lang];
  return {
    title: p.title,
    crumb: p.name,
    intro: p.intro,
    price: c.price,
    delay: c.delay,
    problemsTitle: c.problemsTitle,
    problems: p.problems,
    includedTitle: c.includedTitle,
    included: [...c.includedBase, ...p.extra],
    stepsTitle: c.stepsTitle,
    steps: c.steps,
    proofTitle: c.proofTitle,
    proof: c.proof,
    faqTitle: c.faqTitle,
    faq: [...c.faqCommon, p.faqChannel],
    cta: c.cta,
  };
}
