import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { OfferPage, type OfferContent } from "@/components/offer-page";
import { withSeo } from "@/lib/seo";

export const runtime = "nodejs";

const meta = {
  en: {
    title: "Freelance n8n Expert – AI Agents & Automation | Stiamond",
    description:
      "Hire a freelance n8n expert: WhatsApp AI agents, customer service and custom workflows for small businesses. From $2,000, delivered in 2–4 weeks.",
  },
  fr: {
    title: "Expert n8n freelance – Agents IA et automatisation | Stiamond",
    description:
      "Expert n8n freelance : agents IA WhatsApp, service client et workflows sur mesure pour PME. À partir de 2 000 $, livré en 2 à 4 semaines, en français ou en anglais.",
  },
};

const content: Record<"en" | "fr", OfferContent> = {
  en: {
    title: "n8n automation and AI agents",
    crumb: "n8n Expert",
    heading: "Freelance n8n expert: AI agents and automations built and supported by one person",
    intro:
      "I design n8n workflows and AI agents that take over your business's repetitive work: answering customers on WhatsApp, qualifying leads, sending follow-ups, copying data between tools. You work directly with me, Josué, from scoping to production.",
    price: "From $2,000 per agent",
    delay: "2–4 weeks · 30-day warranty",
    secondaryCta: { label: "See pricing", href: "/pricing" },
    problemsTitle: "Why hire an n8n expert?",
    problems: [
      "Reliable workflows: error handling, automatic retries, alerts when something stalls.",
      "Controlled costs: the right AI model for each task, with no wasted spend.",
      "Clean integrations: connected to your existing tools (CRM, Google Sheets, Shopify, WooCommerce, WhatsApp, email, Systeme.io).",
      "A system you understand: documentation and a handover call so your team knows how to monitor it.",
    ],
    includedTitle: "Every project includes",
    included: [
      "Scoping of the task",
      "Build and connection to your tools",
      "Testing on real cases",
      "30-day warranty",
      "One-hour handover call",
    ],
    sections: [
      {
        title: "What I can automate for you",
        items: [
          {
            title: "AI customer service agent (WhatsApp, website, email)",
            text: "An agent that answers common questions 24/7 (pricing, availability, order tracking, opening hours) and hands complex cases to your team.",
          },
          {
            title: "360° social media management",
            text: "Scheduling, posting, replying to comments and performance reporting.",
          },
          {
            title: "Lead qualification and follow-up",
            text: "Every inbound request (form, WhatsApp, Facebook) is analyzed, scored, saved to your CRM and followed up automatically if it goes unanswered.",
          },
          {
            title: "Internal processes",
            text: "Automatic quotes and invoices, order entry, sync between store, inventory and accounting, weekly reports sent by email.",
          },
        ],
      },
      {
        title: "Why Stiamond",
        items: [
          { title: "One point of contact", text: "You talk to the person building your automation, with no middlemen." },
          { title: "Already in production", text: "n8n AI agents are running in production." },
          { title: "The full picture", text: "Besides n8n, I build websites, online stores and ad campaigns, so your automation fits your whole business." },
          { title: "Convenient time zone", text: "Based in Cotonou (UTC+1), 0–1 hour from London, Paris and Berlin; available for North America by appointment." },
          { title: "Bilingual", text: "Projects run in English or French." },
        ],
      },
    ],
    pricing: {
      title: "Pricing (starting at)",
      headers: ["Package", "Best for", "Starting at", "Timeline"],
      rows: [
        ["Simple automation", "One specific task across 2–3 tools (e.g. form → CRM → email)", "$1,500", "1–2 weeks"],
        ["n8n AI agent", "A complete agent: customer service, social media or lead qualification", "$2,000", "2–4 weeks"],
        ["Monthly retainer", "Improvements, new workflows and priority support (up to 60 h)", "$3,000 / month", "Ongoing"],
      ],
      note: "Third-party subscriptions (n8n Cloud or server, AI APIs, WhatsApp Business) are paid by you and estimated during scoping. Payment: 50% upfront, 50% on delivery. International payments via Wise (USD, EUR, GBP, CAD); in Benin by mobile money or bank transfer.",
    },
    stepsTitle: "How a project works",
    steps: [
      { title: "Scoping", text: "You describe the task; I define the expected outcome, the tools to connect and a quote." },
      { title: "Build", text: "I build the workflow, connect it to your tools and show you early results." },
      { title: "Testing", text: "The agent is tested on your real cases, then fine-tuned." },
      { title: "Go-live and handover", text: "You get documentation and a one-hour call on how to monitor it. The 30-day warranty starts." },
    ],
    proofTitle: "Experience",
    proof: "Stiamond runs n8n AI agents in production, alongside 18+ online stores and 69+ ad campaigns.",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "What is n8n?",
        a: "n8n is an automation tool that connects your apps and AI models to run tasks without manual work. It can be self-hosted on your own server, keeping your data under your control.",
      },
      {
        q: "How much does an n8n expert cost?",
        a: "At Stiamond, a simple automation starts at $1,500 and a complete AI agent at $2,000. The final price depends on the number of tools and the complexity of the task. You get a quote after scoping.",
      },
      {
        q: "Do I need an n8n subscription?",
        a: "Yes: either n8n Cloud (monthly plan) or n8n self-hosted on a VPS. I handle the setup and recommend the most cost-effective option for your usage.",
      },
      {
        q: "Can you build a WhatsApp AI agent?",
        a: "Yes. The agent replies through WhatsApp Business and escalates complex requests to someone on your team.",
      },
      {
        q: "Do you work with clients in the US, UK, Canada or Europe?",
        a: "Yes, fully remote, in English or French. International payments go through Wise.",
      },
      {
        q: "What if the automation stops working?",
        a: "During the 30-day warranty, I fix issues at no cost. After that, you can choose the monthly retainer or request one-off support.",
      },
    ],
    closing: {
      title: "Which task do you want to stop doing by hand?",
      text: "Describe it in a few lines. I reply within one business day with a first estimate.",
    },
    cta: "Describe the task to automate",
    offers: [
      { name: "Simple automation", price: "1500" },
      { name: "n8n AI agent", price: "2000" },
    ],
  },
  fr: {
    title: "Automatisation n8n et agents IA",
    crumb: "Expert n8n",
    heading: "Expert n8n freelance : vos agents IA et automatisations, construits et suivis par une seule personne",
    intro:
      "Je conçois des workflows n8n et des agents IA qui prennent en charge les tâches répétitives de votre entreprise : répondre aux clients sur WhatsApp, qualifier les prospects, relancer, recopier des données d'un outil à l'autre. Vous travaillez directement avec moi, Josué, de l'analyse jusqu'à la mise en production.",
    price: "À partir de 2 000 $ par agent",
    delay: "2 à 4 semaines · garantie 30 jours",
    secondaryCta: { label: "Voir les tarifs", href: "/pricing" },
    problemsTitle: "Pourquoi faire appel à un expert n8n ?",
    problems: [
      "Un workflow fiable : gestion des erreurs, relances automatiques, alertes quand quelque chose bloque.",
      "Des coûts maîtrisés : le bon modèle d'IA pour chaque tâche, sans dépense inutile.",
      "Une intégration propre : connexion à vos outils existants (CRM, Google Sheets, Shopify, WooCommerce, WhatsApp, e-mail, Systeme.io).",
      "Une solution que vous comprenez : documentation et appel de transfert pour que votre équipe sache la surveiller.",
    ],
    includedTitle: "Chaque projet inclut",
    included: [
      "Cadrage de la tâche",
      "Construction et connexion à vos outils",
      "Tests sur des cas réels",
      "Garantie de 30 jours",
      "Appel de transfert d'une heure",
    ],
    sections: [
      {
        title: "Ce que je peux automatiser pour vous",
        items: [
          {
            title: "Agent IA de service client (WhatsApp, site web, e-mail)",
            text: "Un agent qui répond 24 h/24 aux questions fréquentes (prix, disponibilité, suivi de commande, horaires) et transmet les cas complexes à votre équipe.",
          },
          {
            title: "Gestion des réseaux sociaux à 360°",
            text: "Planification, publication, réponses aux commentaires et rapport de performance.",
          },
          {
            title: "Qualification et relance des prospects",
            text: "Chaque demande reçue (formulaire, WhatsApp, Facebook) est analysée, notée, enregistrée dans votre CRM, puis relancée automatiquement si elle reste sans réponse.",
          },
          {
            title: "Processus internes",
            text: "Devis et factures générés automatiquement, saisie de commandes, synchronisation entre boutique, stock et comptabilité, rapports hebdomadaires envoyés par e-mail.",
          },
        ],
      },
      {
        title: "Pourquoi Stiamond",
        items: [
          { title: "Un seul interlocuteur", text: "Vous parlez à la personne qui construit votre automatisation, sans intermédiaire." },
          { title: "Déjà en production", text: "Des agents IA n8n tournent en production." },
          { title: "Une vision complète", text: "En plus de n8n, je développe des sites, des boutiques et des campagnes publicitaires. L'automatisation s'intègre donc à toute votre activité." },
          { title: "Bien placé pour l'Europe et l'Afrique", text: "Basé à Cotonou (UTC+1), à 0 à 1 h de décalage de Paris, Bruxelles et Genève. Disponible pour le Canada sur rendez-vous." },
          { title: "Bilingue", text: "Projets menés en français ou en anglais." },
        ],
      },
    ],
    pricing: {
      title: "Tarifs (à partir de)",
      headers: ["Offre", "Pour qui", "À partir de", "Délai"],
      rows: [
        ["Automatisation simple", "Une tâche précise entre 2 ou 3 outils (ex. formulaire → CRM → e-mail)", "1 500 $", "1 à 2 semaines"],
        ["Agent IA n8n", "Un agent complet : service client, réseaux sociaux ou qualification de prospects", "2 000 $", "2 à 4 semaines"],
        ["Suivi mensuel", "Évolutions, nouveaux workflows et support prioritaire (jusqu'à 60 h)", "3 000 $ / mois", "En continu"],
      ],
      note: "Les abonnements aux outils tiers (n8n Cloud ou serveur, API d'IA, WhatsApp Business) sont à votre charge et chiffrés dès le cadrage. Paiement : 50 % à la commande, 50 % à la livraison. International via Wise (USD, EUR, GBP, CAD) ; au Bénin par mobile money ou virement.",
    },
    stepsTitle: "Comment se déroule un projet",
    steps: [
      { title: "Cadrage", text: "Vous décrivez la tâche ; je définis le résultat attendu, les outils à connecter et un devis." },
      { title: "Construction", text: "Je construis le workflow, le connecte à vos outils et vous montre les premiers résultats." },
      { title: "Tests", text: "L'agent est testé sur vos vrais cas, puis ajusté." },
      { title: "Mise en production et transfert", text: "Vous recevez la documentation et un appel d'une heure pour savoir le surveiller. La garantie de 30 jours commence." },
    ],
    proofTitle: "Expérience",
    proof: "Stiamond fait tourner des agents IA n8n en production, en plus de 18+ boutiques en ligne et 69+ campagnes publicitaires.",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Qu'est-ce que n8n ?",
        a: "n8n est un outil d'automatisation qui relie vos applications et des modèles d'IA pour exécuter des tâches sans intervention manuelle. Il peut être hébergé sur votre propre serveur, ce qui garde vos données sous votre contrôle.",
      },
      {
        q: "Combien coûte un expert n8n ?",
        a: "Chez Stiamond, une automatisation simple démarre à 1 500 $ et un agent IA complet à 2 000 $. Le prix final dépend du nombre d'outils à connecter et de la complexité de la tâche. Vous recevez un devis après le cadrage.",
      },
      {
        q: "Faut-il un abonnement n8n ?",
        a: "Oui : soit n8n Cloud (abonnement mensuel), soit n8n installé sur un serveur (VPS). Je m'occupe de l'installation et vous conseille la solution la moins chère pour votre usage.",
      },
      {
        q: "Pouvez-vous créer un agent IA sur WhatsApp ?",
        a: "Oui. L'agent répond via WhatsApp Business et transmet les demandes complexes à une personne de votre équipe.",
      },
      {
        q: "Travaillez-vous avec des entreprises en France, en Belgique, en Suisse ou au Canada ?",
        a: "Oui, entièrement à distance, en français ou en anglais. Les paiements internationaux passent par Wise.",
      },
      {
        q: "Que se passe-t-il si l'automatisation ne fonctionne plus ?",
        a: "Pendant les 30 jours de garantie, je corrige sans frais. Ensuite, vous pouvez choisir le suivi mensuel ou demander une intervention ponctuelle.",
      },
    ],
    closing: {
      title: "Quelle tâche voulez-vous ne plus faire à la main ?",
      text: "Décrivez-la en quelques lignes. Je réponds sous 24 h ouvrées avec une première estimation.",
    },
    cta: "Décrire ma tâche à automatiser",
    offers: [
      { name: "Automatisation simple", price: "1500" },
      { name: "Agent IA n8n", price: "2000" },
    ],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return withSeo("/n8n-automation", meta[locale]);
}

export default async function N8nAutomationPage() {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return (
    <OfferPage
      content={content[locale]}
      route="/n8n-automation"
      locale={locale}
      area={["BJ", "FR", "BE", "CH", "CA", "Worldwide"]}
    />
  );
}
