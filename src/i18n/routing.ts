import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  // hreflang is declared once, in the page <head> (see withSeo). The automatic HTTP Link header
  // duplicated it with different URLs (trailing slash, single-language posts) and caused conflicts.
  alternateLinks: false,
});
