import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { OfferPage, type OfferContent } from "@/components/offer-page";
import { withSeo } from "@/lib/seo";

export const runtime = "nodejs";

const meta = {
  "en": {
    "title": "n8n automation and AI agents for small businesses",
    "description": "A custom n8n AI agent connected to your tools, for customer service, social media or internal workflows. From $2,000, usually 2 to 4 weeks."
  },
  "fr": {
    "title": "Automatisation n8n et agents IA pour PME",
    "description": "Un agent IA n8n connecté à vos outils : service client, réseaux sociaux ou tâches internes. À partir de 2 000 $, en 2 à 4 semaines en général."
  }
};

const content: Record<"en" | "fr", OfferContent> = {
  "en": {
    "title": "n8n automation and AI agents for small businesses",
    "intro": "Stiamond builds n8n workflows and AI agents that take over repetitive work in customer service, social media and internal processes.",
    "price": "From $2,000",
    "delay": "usually 2 to 4 weeks",
    "problemsTitle": "This is for you if",
    "problems": [
      "Your team answers the same questions again and again",
      "Information is copied by hand from one tool to another",
      "Follow-ups get forgotten when the week is busy"
    ],
    "includedTitle": "What is included",
    "included": [
      "One n8n agent built for your use case",
      "Connection to your tools",
      "Testing and fine-tuning",
      "30-day warranty",
      "One-hour handover call"
    ],
    "stepsTitle": "How it works",
    "steps": [
      {
        "title": "Choose the task",
        "text": "We pick one repetitive task and define what success looks like."
      },
      {
        "title": "Build and test",
        "text": "The workflow is connected to your tools and tested on real cases."
      },
      {
        "title": "Handover",
        "text": "You learn how it runs and what to watch."
      }
    ],
    "proofTitle": "Experience",
    "proof": "Stiamond runs AI agents in production.",
    "faqTitle": "Frequently asked questions",
    "faq": [
      {
        "q": "What is n8n?",
        "a": "n8n is a workflow automation tool that connects applications and AI models so that tasks run without manual work."
      },
      {
        "q": "How much does an n8n automation cost?",
        "a": "From $2,000 for one agent. Third-party tool and AI usage fees are separate and discussed during scoping."
      },
      {
        "q": "Do you work with clients abroad?",
        "a": "Yes, remotely, in English or French. International payments are made through Wise."
      }
    ],
    "cta": "Describe my task"
  },
  "fr": {
    "title": "Automatisation n8n et agents IA pour PME",
    "intro": "Stiamond construit des workflows n8n et des agents IA qui prennent en charge les tâches répétitives : service client, réseaux sociaux et processus internes.",
    "price": "À partir de 2 000 $",
    "delay": "2 à 4 semaines en général",
    "problemsTitle": "Cette offre est pour vous si",
    "problems": [
      "Votre équipe répond sans cesse aux mêmes questions",
      "Des informations sont recopiées à la main d'un outil à l'autre",
      "Les relances sont oubliées quand la semaine est chargée"
    ],
    "includedTitle": "Ce qui est inclus",
    "included": [
      "Un agent n8n construit pour votre besoin",
      "Connexion à vos outils",
      "Tests et réglages",
      "Garantie 30 jours",
      "Appel de transfert d'une heure"
    ],
    "stepsTitle": "Comment ça se passe",
    "steps": [
      {
        "title": "Choisir la tâche",
        "text": "Nous retenons une tâche répétitive et définissons le résultat attendu."
      },
      {
        "title": "Construire et tester",
        "text": "Le workflow est connecté à vos outils et testé sur des cas réels."
      },
      {
        "title": "Transmettre",
        "text": "Vous apprenez comment il fonctionne et quoi surveiller."
      }
    ],
    "proofTitle": "Expérience",
    "proof": "Stiamond fait tourner des agents IA en production.",
    "faqTitle": "Questions fréquentes",
    "faq": [
      {
        "q": "Qu'est-ce que n8n ?",
        "a": "n8n est un outil d'automatisation qui relie des applications et des modèles d'IA pour exécuter des tâches sans saisie manuelle."
      },
      {
        "q": "Combien coûte une automatisation n8n ?",
        "a": "À partir de 2 000 $ pour un agent. Les frais des outils tiers et de l'IA sont à part et abordés au cadrage."
      },
      {
        "q": "Travaillez-vous à distance ?",
        "a": "Oui, en français ou en anglais. Les paiements internationaux passent par Wise."
      }
    ],
    "cta": "Décrire ma tâche"
  }
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return withSeo("/n8n-automation", meta[locale]);
}

export default async function N8nAutomationPage() {
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  return <OfferPage content={content[locale]} route="/n8n-automation" locale={locale} area={["Bénin", "Europe", "United States", "United Arab Emirates"]} />;
}
