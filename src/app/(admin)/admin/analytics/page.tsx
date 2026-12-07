import Link from "next/link";
import { requireAdminPage } from "@/lib/authz";
import { ga4Config, runReports, type Row } from "@/lib/ga4";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PERIODS = [7, 28, 90];

function Table({ title, head, rows }: { title: string; head: string[]; rows: Row[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card p-6">
      <h3 className="text-h5 font-semibold">{title}</h3>
      {rows.length === 0 ? (
        <p className="mt-4 text-body-sm text-muted-foreground">No data for this period.</p>
      ) : (
        <table className="mt-4 w-full text-body-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              {head.map((h, i) => (
                <th key={h} className={`py-2 font-medium ${i ? "text-right" : "text-left"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.dimensions.join("|")}>
                <td className="max-w-xs truncate py-2">{row.dimensions.join(" · ")}</td>
                {row.metrics.map((m, i) => (
                  <td key={i} className="py-2 text-right tabular-nums">{m.toLocaleString("en-US")}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  await requireAdminPage();

  const requested = Number((await searchParams).days);
  const days = PERIODS.includes(requested) ? requested : 28;

  if (!ga4Config()) {
    return (
      <div className="space-y-4">
        <h2 className="text-h3">Analytics</h2>
        <p className="text-body">Google Analytics is not connected yet. To connect it:</p>
        <ol className="list-decimal space-y-2 pl-6 text-body-sm">
          <li>In Google Cloud, enable the &quot;Google Analytics Data API&quot; and create a service account with a JSON key.</li>
          <li>In GA4, Admin → Property access management, add the service account email as Viewer.</li>
          <li>Add the Worker secrets GA4_PROPERTY_ID (numeric), GA4_CLIENT_EMAIL and GA4_PRIVATE_KEY with <code>npx wrangler secret put NAME</code>.</li>
        </ol>
      </div>
    );
  }

  let reports: Row[][];
  try {
    reports = await runReports(days, [
      { metrics: ["activeUsers", "sessions", "screenPageViews", "engagementRate"] },
      { dimensions: ["pagePath"], metrics: ["screenPageViews", "activeUsers"] },
      { dimensions: ["sessionSource", "sessionMedium"], metrics: ["sessions", "activeUsers"] },
      { dimensions: ["country"], metrics: ["activeUsers", "sessions"] },
      { dimensions: ["deviceCategory"], metrics: ["activeUsers", "sessions"] },
      { dimensions: ["eventName"], metrics: ["eventCount"], events: ["contact_click", "generate_lead"] },
    ]);
  } catch (error) {
    return (
      <div className="space-y-4">
        <h2 className="text-h3">Analytics</h2>
        <p role="alert" className="text-body text-destructive">
          {error instanceof Error ? error.message : "Could not read Google Analytics."}
        </p>
      </div>
    );
  }

  const [totals, pages, sources, countries, devices, contacts] = reports;
  const [users = 0, sessions = 0, views = 0, engagement = 0] = totals[0]?.metrics ?? [];
  const cards = [
    ["Active users", users.toLocaleString("en-US")],
    ["Sessions", sessions.toLocaleString("en-US")],
    ["Page views", views.toLocaleString("en-US")],
    ["Engagement rate", `${(engagement * 100).toFixed(1)} %`],
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-h3">Analytics</h2>
          <p className="mt-2 text-body-sm text-muted-foreground">
            Google Analytics, last {days} days up to yesterday. Visitors who refuse cookies are not counted.
          </p>
        </div>
        <nav className="flex gap-2">
          {PERIODS.map((p) => (
            <Link
              key={p}
              href={`/admin/analytics?days=${p}`}
              className={`rounded-md border border-border px-3 py-1.5 text-body-sm ${p === days ? "bg-primary/10 text-primary" : ""}`}
            >
              {p} days
            </Link>
          ))}
        </nav>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border bg-card p-6">
            <div className="text-h3 font-bold">{value}</div>
            <div className="text-body-sm text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Table title="Top pages" head={["Page", "Views", "Users"]} rows={pages} />
        <Table title="Traffic sources" head={["Source", "Sessions", "Users"]} rows={sources} />
        <Table title="Countries" head={["Country", "Users", "Sessions"]} rows={countries} />
        <Table title="Devices" head={["Device", "Users", "Sessions"]} rows={devices} />
        <Table title="Contact actions" head={["Event", "Count"]} rows={contacts} />
      </div>
    </div>
  );
}
