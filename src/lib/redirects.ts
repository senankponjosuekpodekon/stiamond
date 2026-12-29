// Permanent (301) redirects for removed or renamed pages.
// Add one line per old URL, then the old page keeps its ranking instead of becoming a 404.
// Paths are written without a language prefix; the /fr version is generated automatically.
export const PERMANENT_REDIRECTS: { from: string; to: string }[] = [
  // { from: "/ancienne-page", to: "/nouvelle-page" },
];

// Exact one-way redirects (no automatic /fr copy), e.g. an English URL that only holds a French article.
export const EXACT_REDIRECTS: { source: string; destination: string }[] = [
  { source: "/blog/agent-ia-pme", destination: "/fr/blog/agent-ia-pme" },
];

export function buildRedirects() {
  return [
    ...EXACT_REDIRECTS.map((r) => ({ ...r, permanent: true })),
    ...PERMANENT_REDIRECTS.flatMap(({ from, to }) => [
    { source: from, destination: to, permanent: true },
    { source: `/fr${from}`, destination: to === "/" ? "/fr" : `/fr${to}`, permanent: true },
  ]),
  ];
}
