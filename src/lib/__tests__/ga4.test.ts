import { generateKeyPairSync } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { runReports } from "@/lib/ga4";

describe("ga4", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("signs in and maps report rows", async () => {
    const { privateKey } = generateKeyPairSync("rsa", {
      modulusLength: 2048,
      privateKeyEncoding: { type: "pkcs8", format: "pem" },
      publicKeyEncoding: { type: "spki", format: "pem" },
    });
    vi.stubEnv("GA4_PROPERTY_ID", "123");
    vi.stubEnv("GA4_CLIENT_EMAIL", "robot@example.com");
    vi.stubEnv("GA4_PRIVATE_KEY", privateKey.replace(/\n/g, "\\n"));
    vi.stubGlobal("fetch", async (url: string) =>
      Response.json(
        url.includes("oauth2")
          ? { access_token: "t" }
          : { rows: [{ dimensionValues: [{ value: "/" }], metricValues: [{ value: "12" }] }] }
      )
    );

    const [rows] = await runReports(7, [{ dimensions: ["pagePath"], metrics: ["screenPageViews"] }]);
    expect(rows).toEqual([{ dimensions: ["/"], metrics: [12] }]);
  });
});
