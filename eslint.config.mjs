import { defineConfig } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig([
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      ".open-next/**",
      "out/**",
      "build/**",
      "test-results/**",
      "playwright-report/**",
      "drizzle/**",
      "*.config.ts",
      "*.config.mjs",
      "next-env.d.ts",
    ],
  },
  {
    extends: [...nextCoreWebVitals, ...nextTypescript],
    rules: {
      // Mount-time effects that read localStorage or fetch initial data are
      // legitimate in this codebase; the rule targets cascading-render abuse.
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);