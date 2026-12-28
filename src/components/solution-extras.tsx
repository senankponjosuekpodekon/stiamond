import { Container } from "@/components/container";
import { Link } from "@/i18n/navigation";

type Lang = "en" | "fr";
export type SolutionKey = "ai" | "cloud" | "software" | "growth";

type Extra = {
  forTitle: string;
  forItems: string[];
  howTitle: string;
  how: { title: string; text: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
};

const UI: Record<Lang, { pricing: string; contact: string; more: string }> = {
  en: { pricing: "See pricing", contact: "Discuss your project", more: "Go further" },
  fr: { pricing: "Voir les tarifs", contact: "Parler de votre projet", more: "Aller plus loin" },
};

const DATA: Record<SolutionKey, Record<Lang, Extra>> = {
  ai: {
    en: {
      forTitle: "Who this is for",
      forItems: [
        "Teams that answer the same questions or copy the same data every day",
        "Small businesses that want an AI agent connected to the tools they already use",
        "Founders who want a working prototype before committing to a large build",
      ],
      howTitle: "How we work",
      how: [
        { title: "Pick one task", text: "We choose a repetitive task and define what success looks like in plain terms." },
        { title: "Build and test", text: "We build the workflow or agent, connect your tools and test it on real cases." },
        { title: "Hand over", text: "You learn how it runs, what to monitor and how to change it." },
      ],
      faqTitle: "Common questions",
      faq: [
        { q: "Do I need technical staff to run an AI agent?", a: "No. We hand it over with a short walkthrough, and you can ask us to keep maintaining it." },
        { q: "What happens if the agent makes a mistake?", a: "We design a human check for sensitive steps and log what the agent does, so errors can be seen and corrected." },
      ],
    },
    fr: {
      forTitle: "Pour qui",
      forItems: [
        "Les équipes qui répondent chaque jour aux mêmes questions ou recopient les mêmes données",
        "Les petites entreprises qui veulent un agent IA relié aux outils qu'elles utilisent déjà",
        "Les fondateurs qui veulent un prototype fonctionnel avant de s'engager dans un gros chantier",
      ],
      howTitle: "Comment nous travaillons",
      how: [
        { title: "Choisir une tâche", text: "Nous retenons une tâche répétitive et définissons simplement ce qu'est une réussite." },
        { title: "Construire et tester", text: "Nous construisons le workflow ou l'agent, le relions à vos outils et le testons sur des cas réels." },
        { title: "Transmettre", text: "Vous savez comment il fonctionne, quoi surveiller et comment le modifier." },
      ],
      faqTitle: "Questions fréquentes",
      faq: [
        { q: "Faut-il une équipe technique pour faire tourner un agent IA ?", a: "Non. Nous le transmettons avec une courte prise en main, et vous pouvez nous demander d'en assurer la maintenance." },
        { q: "Que se passe-t-il si l'agent se trompe ?", a: "Nous prévoyons une vérification humaine pour les étapes sensibles et un journal de ses actions, pour repérer et corriger les erreurs." },
      ],
    },
  },
  cloud: {
    en: {
      forTitle: "Who this is for",
      forItems: [
        "Teams whose deployments are manual, slow or stressful",
        "Startups moving from a single server to a setup that can grow",
        "Businesses that want clearer monitoring, backups and security basics",
      ],
      howTitle: "How we work",
      how: [
        { title: "Review", text: "We look at how your application is hosted, deployed and monitored today." },
        { title: "Improve", text: "We set up containers, automated deployments and backups that fit your size and budget." },
        { title: "Document", text: "You receive clear notes so anyone on your team can run and fix the setup." },
      ],
      faqTitle: "Common questions",
      faq: [
        { q: "Do I have to move to a big cloud provider?", a: "Not necessarily. We choose the hosting that fits your traffic and budget, from a simple server to a managed platform." },
        { q: "Can you take over an existing setup?", a: "Yes. We start with a review of what exists, then propose changes in small, safe steps." },
      ],
    },
    fr: {
      forTitle: "Pour qui",
      forItems: [
        "Les équipes dont les mises en ligne sont manuelles, lentes ou stressantes",
        "Les startups qui passent d'un seul serveur à une architecture qui peut grandir",
        "Les entreprises qui veulent une meilleure supervision, des sauvegardes et une sécurité de base",
      ],
      howTitle: "Comment nous travaillons",
      how: [
        { title: "Faire le point", text: "Nous regardons comment votre application est hébergée, déployée et surveillée aujourd'hui." },
        { title: "Améliorer", text: "Nous mettons en place conteneurs, déploiements automatiques et sauvegardes adaptés à votre taille et à votre budget." },
        { title: "Documenter", text: "Vous recevez des notes claires pour que votre équipe puisse exploiter et dépanner l'ensemble." },
      ],
      faqTitle: "Questions fréquentes",
      faq: [
        { q: "Dois-je passer chez un grand fournisseur cloud ?", a: "Pas forcément. Nous choisissons l'hébergement adapté à votre trafic et à votre budget, du simple serveur à la plateforme gérée." },
        { q: "Pouvez-vous reprendre une installation existante ?", a: "Oui. Nous commençons par un état des lieux, puis proposons des changements par petites étapes sûres." },
      ],
    },
  },
  software: {
    en: {
      forTitle: "Who this is for",
      forItems: [
        "Founders who need a first version of a web or mobile product",
        "Businesses replacing spreadsheets or manual processes with a custom tool",
        "Teams that need an extra full-stack developer on a defined project",
      ],
      howTitle: "How we work",
      how: [
        { title: "Scope", text: "We write down what the first version must do, and what can wait." },
        { title: "Build in steps", text: "You see working software regularly, not only at the end." },
        { title: "Launch and support", text: "We deploy, check that everything works in production and stay available for fixes." },
      ],
      faqTitle: "Common questions",
      faq: [
        { q: "Which technologies do you use?", a: "Mainly React, Next.js, Vue, Laravel, NestJS and Flutter, chosen according to your project rather than by habit." },
        { q: "Who owns the code?", a: "You do. We agree on ownership and access before the project starts." },
      ],
    },
    fr: {
      forTitle: "Pour qui",
      forItems: [
        "Les fondateurs qui ont besoin d'une première version d'un produit web ou mobile",
        "Les entreprises qui remplacent des tableurs ou des tâches manuelles par un outil sur mesure",
        "Les équipes qui ont besoin d'un développeur full-stack en renfort sur un projet défini",
      ],
      howTitle: "Comment nous travaillons",
      how: [
        { title: "Cadrer", text: "Nous écrivons ce que la première version doit faire, et ce qui peut attendre." },
        { title: "Construire par étapes", text: "Vous voyez un logiciel qui fonctionne régulièrement, pas seulement à la fin." },
        { title: "Lancer et suivre", text: "Nous déployons, vérifions que tout fonctionne en production et restons disponibles pour les corrections." },
      ],
      faqTitle: "Questions fréquentes",
      faq: [
        { q: "Quelles technologies utilisez-vous ?", a: "Principalement React, Next.js, Vue, Laravel, NestJS et Flutter, choisies selon votre projet plutôt que par habitude." },
        { q: "À qui appartient le code ?", a: "À vous. Nous convenons de la propriété et des accès avant le début du projet." },
      ],
    },
  },
  growth: {
    en: {
      forTitle: "Who this is for",
      forItems: [
        "Businesses with a website that brings few visitors or few enquiries",
        "Online stores that want to run Meta, Google or TikTok ads with proper tracking",
        "Owners who want to know which marketing actions actually bring customers",
      ],
      howTitle: "How we work",
      how: [
        { title: "Measure", text: "We set up analytics and conversion tracking so results are visible." },
        { title: "Improve", text: "We fix technical SEO, product feeds and landing pages, then launch campaigns." },
        { title: "Report", text: "You receive simple reports: what was done, what it cost and what it brought." },
      ],
      faqTitle: "Common questions",
      faq: [
        { q: "How long does SEO take to show results?", a: "Usually several months. Technical fixes are quick, but rankings depend on content, links and competition." },
        { q: "Do you manage ad budgets?", a: "We set up and run campaigns. The ad spend itself stays in your own ad accounts, so you keep control." },
      ],
    },
    fr: {
      forTitle: "Pour qui",
      forItems: [
        "Les entreprises dont le site attire peu de visiteurs ou peu de demandes",
        "Les boutiques en ligne qui veulent lancer des publicités Meta, Google ou TikTok avec un vrai suivi",
        "Les dirigeants qui veulent savoir quelles actions marketing apportent réellement des clients",
      ],
      howTitle: "Comment nous travaillons",
      how: [
        { title: "Mesurer", text: "Nous installons l'analyse du trafic et le suivi des conversions pour que les résultats soient visibles." },
        { title: "Améliorer", text: "Nous corrigeons le SEO technique, les flux produits et les pages d'atterrissage, puis lançons les campagnes." },
        { title: "Rendre compte", text: "Vous recevez des rapports simples : ce qui a été fait, ce que cela a coûté et ce que cela a apporté." },
      ],
      faqTitle: "Questions fréquentes",
      faq: [
        { q: "Combien de temps faut-il pour voir les résultats du SEO ?", a: "En général plusieurs mois. Les corrections techniques sont rapides, mais le classement dépend du contenu, des liens et de la concurrence." },
        { q: "Gérez-vous les budgets publicitaires ?", a: "Nous créons et pilotons les campagnes. Le budget publicitaire reste dans vos propres comptes, pour que vous gardiez le contrôle." },
      ],
    },
  },
};

export function SolutionExtras({ solution, lang }: { solution: SolutionKey; lang: Lang }) {
  const c = DATA[solution][lang];
  const ui = UI[lang];
  return (
    <section className="border-t border-border py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-3xl space-y-14">
          <div>
            <h2 className="text-h3">{c.forTitle}</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-body">
              {c.forItems.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-h3">{c.howTitle}</h2>
            <ol className="mt-6 space-y-5">
              {c.how.map((s, i) => (
                <li key={s.title}>
                  <h3 className="text-h5 font-semibold">{i + 1}. {s.title}</h3>
                  <p className="mt-1 text-body text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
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
          <p className="text-body">
            {ui.more} : <Link href="/pricing" className="text-primary hover:underline">{ui.pricing}</Link> ·{" "}
            <Link href="/contact" className="text-primary hover:underline">{ui.contact}</Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
