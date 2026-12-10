// Permanent (301) redirects for removed or renamed pages.
// Add one line per old URL, then the old page keeps its ranking instead of becoming a 404.
// Paths are written without a language prefix; the /fr version is generated automatically.
export const PERMANENT_REDIRECTS: { from: string; to: string }[] = [
  // { from: "/ancienne-page", to: "/nouvelle-page" },
];

export function buildRedirects() {
  return PERMANENT_REDIRECTS.flatMap(({ from, to }) => [
    { source: from, destination: to, permanent: true },
    { source: `/fr${from}`, destination: to === "/" ? "/fr" : `/fr${to}`, permanent: true },
  ]);
}
