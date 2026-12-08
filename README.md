# stiamond

Site vitrine + portail client de Stiamond Digital — [stiamond.net](https://stiamond.net).

## Stack

- **Next.js 15** (App Router, React 19), TypeScript, Tailwind CSS
- **next-intl** — bilingue fr/en
- **Drizzle ORM + Neon PostgreSQL** — utilisateurs, projets, factures, messages, blog, témoignages
- **NextAuth v5** — auth par credentials (JWT)
- **Resend** — emails transactionnels
- **Cloudflare Workers** — déploiement via OpenNext (`@opennextjs/cloudflare`)

## Espaces

- `/[locale]` — site marketing public (fr/en) : solutions, tarifs, FAQ, blog, contact
- `/app` — portail client : dashboard, projets, factures, profil
- `/admin` — back-office : messages, blog, témoignages, factures, analytics
- `/messages/[token]` — conversation client sans compte (par token)

## Développement

```bash
npm ci
cp .env.example .env   # remplir DATABASE_URL, AUTH_SECRET, …
npm run dev
```

## Scripts utiles

- `npm run lint` / `npm run type-check` / `npm run build`
- `npm run test` — tests unitaires (vitest)
- `npm run test:e2e` — tests E2E (playwright)
- `npm run db:generate` / `npm run db:migrate` — migrations Drizzle
- `npm run pages:build` — build Cloudflare (OpenNext)
- `npm run pages:deploy` — déploiement wrangler

## CI/CD

GitHub Actions (`.github/workflows/ci.yml`) : lint + typecheck + build + tests unitaires + E2E sur chaque push/PR, déploiement Cloudflare automatique sur `main`.
