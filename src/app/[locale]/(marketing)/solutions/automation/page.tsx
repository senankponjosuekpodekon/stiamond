import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Zap, Check, ArrowRight, MessageSquare, Share2, Bot, BarChart } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";
import type { Metadata } from "next";
import { generatePageMetadata, withSeo } from "@/lib/seo";

export const runtime = "nodejs";

async function baseMetadata(): Promise<Metadata> {
  return generatePageMetadata("automation");
}

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("/solutions/automation", await baseMetadata());
}

type Copy = {
  features: string[];
  useCases: { icon: typeof Zap; title: string; description: string }[];
  h1: string;
  lead: string;
  start: string;
  pricing: string;
  useCasesLabel: string;
  useCasesTitle: string;
  useCasesLead: string;
  featuresLabel: string;
  featuresTitle: string;
  proofTitle: string;
  proofText: string;
  priceIntro: string;
  local: string;
  international: string;
  timeline: string;
  startProject: string;
  stats: [string, string][];
};

const COPY: Record<"en" | "fr", Copy> = {
  en: {
    features: [
      "AI-powered customer service agent — 24/7 responses on your website",
      "Social media management — 360° automation across platforms",
      "Workflow orchestration with n8n — 200+ integrations",
      "AI triggers — smart automation based on customer behavior",
      "Real-time monitoring and analytics dashboards",
      "Multi-channel — WhatsApp, email, web chat, social media",
      "Custom business logic — tailored to your processes",
      "Seamless integration with your existing tools and CRM",
    ],
    useCases: [
      { icon: MessageSquare, title: "Customer Service Automation", description: "An AI agent that handles customer questions 24/7 on your website, WhatsApp, or email. Escalates complex cases to your team." },
      { icon: Share2, title: "Social Media 360°", description: "An n8n agent that manages your social media end-to-end — content scheduling, posting, engagement, and analytics reporting." },
      { icon: Bot, title: "Business Process Automation", description: "Automate repetitive workflows — invoicing, data entry, lead qualification, email sequences, and reporting." },
      { icon: BarChart, title: "Data Pipelines", description: "Connect your tools and automate data flow — from CRM to analytics, from orders to accounting, from leads to follow-up." },
    ],
    h1: "AI Automation Agents — Automate your customer service and social media",
    lead: "n8n-powered AI agents that handle customer service, social media management, and business workflows. Already running in production for real clients.",
    start: "Start automating",
    pricing: "View pricing",
    useCasesLabel: "Use Cases",
    useCasesTitle: "What you can automate",
    useCasesLead: "From customer service to social media to back-office workflows.",
    featuresLabel: "Features",
    featuresTitle: "What's included",
    proofTitle: "Proven in production",
    proofText: "An n8n AI agent managing 360° social media for a real e-commerce brand — content scheduling, posting, engagement, and analytics. Live and running.",
    priceIntro: "Pricing:",
    local: "(local) /",
    international: "(international).",
    timeline: "Timeline: 2–4 weeks.",
    startProject: "Start your automation project",
    stats: [["24/7", "Customer service uptime"], ["200+", "Integrations available"], ["360°", "Social media coverage"], ["Live", "In production"]],
  },
  fr: {
    features: [
      "Agent IA de service client — réponses 24 h/24 sur votre site",
      "Gestion des réseaux sociaux — automatisation 360° sur toutes les plateformes",
      "Orchestration de workflows avec n8n — plus de 200 intégrations",
      "Déclencheurs IA — automatisation intelligente selon le comportement des clients",
      "Suivi en temps réel et tableaux de bord d'analyse",
      "Multicanal — WhatsApp, e-mail, chat web, réseaux sociaux",
      "Logique métier sur mesure — adaptée à vos processus",
      "Intégration fluide avec vos outils et votre CRM existants",
    ],
    useCases: [
      { icon: MessageSquare, title: "Automatisation du service client", description: "Un agent IA qui répond aux questions de vos clients 24 h/24 sur votre site, WhatsApp ou par e-mail. Il transmet les cas complexes à votre équipe." },
      { icon: Share2, title: "Réseaux sociaux à 360°", description: "Un agent n8n qui gère vos réseaux sociaux de bout en bout : planification, publication, interactions et rapports de performance." },
      { icon: Bot, title: "Automatisation des processus", description: "Automatisez les tâches répétitives : facturation, saisie de données, qualification des prospects, séquences d'e-mails et rapports." },
      { icon: BarChart, title: "Flux de données", description: "Reliez vos outils et automatisez la circulation des données : du CRM à l'analyse, des commandes à la comptabilité, des prospects au suivi." },
    ],
    h1: "Agents IA d'automatisation — automatisez votre service client et vos réseaux sociaux",
    lead: "Des agents IA propulsés par n8n qui gèrent le service client, les réseaux sociaux et vos processus métier. Déjà en production pour de vrais clients.",
    start: "Commencer l'automatisation",
    pricing: "Voir les tarifs",
    useCasesLabel: "Cas d'usage",
    useCasesTitle: "Ce que vous pouvez automatiser",
    useCasesLead: "Du service client aux réseaux sociaux, jusqu'aux processus internes.",
    featuresLabel: "Fonctionnalités",
    featuresTitle: "Ce qui est inclus",
    proofTitle: "Éprouvé en production",
    proofText: "Un agent IA n8n qui gère les réseaux sociaux à 360° d'une vraie marque e-commerce : planification, publication, interactions et rapports. En ligne et en service.",
    priceIntro: "Tarifs :",
    local: "(local) /",
    international: "(international).",
    timeline: "Délai : 2 à 4 semaines.",
    startProject: "Lancer votre projet d'automatisation",
    stats: [["24 h/24", "Service client disponible"], ["200+", "Intégrations disponibles"], ["360°", "Couverture des réseaux sociaux"], ["En ligne", "En production"]],
  },
};

export default async function AutomationSolutionPage() {
  const lang = (await getLocale()) === "fr" ? "fr" : "en";
  const c = COPY[lang];

  return (
    <>
      <section className="border-b border-border bg-gradient-hero">
        <Container>
          <div className="py-20 md:py-28">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/8 text-primary">
              <Zap className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <h1 className="mt-6 max-w-3xl text-display">{c.h1}</h1>
            <p className="mt-6 max-w-2xl text-body-lg text-muted-foreground">{c.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="primary" size="lg" asChild>
                <Link href="/contact">
                  {c.start}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/pricing">{c.pricing}</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-overline font-semibold uppercase text-accent">{c.useCasesLabel}</p>
            <h2 className="mt-3 text-h2">{c.useCasesTitle}</h2>
            <p className="mt-4 text-body-lg text-muted-foreground">{c.useCasesLead}</p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {c.useCases.map((uc) => (
              <div key={uc.title} className="rounded-lg border border-border bg-card p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/8 text-primary">
                  <uc.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 text-h5 font-semibold">{uc.title}</h3>
                <p className="mt-2 text-body text-muted-foreground">{uc.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface-1/40 py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-overline font-semibold uppercase text-accent">{c.featuresLabel}</p>
            <h2 className="mt-3 text-h2">{c.featuresTitle}</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {c.features.map((f) => (
              <div key={f} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
                <span className="text-body-sm">{f}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <div className="rounded-lg border border-border bg-surface-1/40 p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-h3">{c.proofTitle}</h2>
                <p className="mt-4 text-body-lg text-muted-foreground">{c.proofText}</p>
                <p className="mt-4 text-body text-muted-foreground">
                  {c.priceIntro} <strong className="text-foreground">{lang === "fr" ? "1 500 $–4 000 $" : "$1,500–$4,000"}</strong> {c.local}{" "}
                  <strong className="text-foreground">{lang === "fr" ? "3 000 $–6 000 $" : "$3,000–$6,000"}</strong> {c.international}{" "}
                  {c.timeline}
                </p>
                <div className="mt-8">
                  <Button variant="primary" size="lg" asChild>
                    <Link href="/contact">
                      {c.startProject}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {c.stats.map(([value, label]) => (
                  <div key={label} className="rounded-lg border border-border bg-card p-6 text-center">
                    <div className="text-h2 font-bold text-primary">{value}</div>
                    <div className="mt-1 text-body-sm text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
