// Read-only access to the GA4 Data API with a Google service account.
// Uses Web Crypto so that it also runs on Cloudflare Workers.

export type Row = { dimensions: string[]; metrics: number[] };

export function ga4Config() {
  const propertyId = process.env.GA4_PROPERTY_ID;
  const clientEmail = process.env.GA4_CLIENT_EMAIL;
  const privateKey = process.env.GA4_PRIVATE_KEY?.replace(/\\n/g, "\n");
  return propertyId && clientEmail && privateKey ? { propertyId, clientEmail, privateKey } : null;
}

const base64url = (data: ArrayBuffer | string) =>
  Buffer.from(data as string).toString("base64url");

async function accessToken(clientEmail: string, privateKey: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = [
    base64url(JSON.stringify({ alg: "RS256", typ: "JWT" })),
    base64url(
      JSON.stringify({
        iss: clientEmail,
        scope: "https://www.googleapis.com/auth/analytics.readonly",
        aud: "https://oauth2.googleapis.com/token",
        iat: now,
        exp: now + 3600,
      })
    ),
  ].join(".");

  const der = Buffer.from(privateKey.replace(/-----[^-]+-----|\s/g, ""), "base64");
  const key = await crypto.subtle.importKey(
    "pkcs8",
    der,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, Buffer.from(unsigned));

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${Buffer.from(signature).toString("base64url")}`,
    }),
  });
  if (!res.ok) throw new Error(`Google sign-in refused (${res.status})`);
  return ((await res.json()) as { access_token: string }).access_token;
}

type ReportRequest = { dimensions?: string[]; metrics: string[]; limit?: number; events?: string[] };

export async function runReports(days: number, requests: ReportRequest[]): Promise<Row[][]> {
  const config = ga4Config();
  if (!config) throw new Error("GA4 is not configured");
  const token = await accessToken(config.clientEmail, config.privateKey);

  return Promise.all(
    requests.map(async ({ dimensions = [], metrics, limit = 10, events }) => {
      const res = await fetch(
        `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(config.propertyId)}:runReport`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            dateRanges: [{ startDate: `${days}daysAgo`, endDate: "yesterday" }],
            dimensions: dimensions.map((name) => ({ name })),
            metrics: metrics.map((name) => ({ name })),
            limit,
            ...(dimensions.length && { orderBys: [{ metric: { metricName: metrics[0] }, desc: true }] }),
            ...(events && {
              dimensionFilter: { filter: { fieldName: "eventName", inListFilter: { values: events } } },
            }),
          }),
          cache: "no-store",
        }
      );
      if (!res.ok) throw new Error(`GA4 report refused (${res.status})`);
      const data = (await res.json()) as {
        rows?: { dimensionValues?: { value: string }[]; metricValues: { value: string }[] }[];
      };
      return (data.rows ?? []).map((row) => ({
        dimensions: (row.dimensionValues ?? []).map((d) => d.value),
        metrics: row.metricValues.map((m) => Number(m.value)),
      }));
    })
  );
}
