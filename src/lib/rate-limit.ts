import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";

interface Bucket {
  count: number;
  resetAt: number;
}

function keyFor(scope: string, identifier: string) {
  return `rate_limit:${scope}:${identifier}`;
}

/**
 * Fixed-window rate limiter backed by the site_settings table.
 * Returns true when the caller is over the limit.
 * Fails open (never blocks) when the database is unavailable,
 * so a DB outage does not take down public forms.
 */
export async function isRateLimited(
  scope: string,
  identifier: string,
  max: number,
  windowMs: number
): Promise<boolean> {
  if (!process.env.DATABASE_URL) return false;
  const key = keyFor(scope, identifier);
  const now = Date.now();
  try {
    const [row] = await db
      .select({ value: siteSettings.value })
      .from(siteSettings)
      .where(eq(siteSettings.key, key))
      .limit(1);

    let bucket: Bucket = row ? (JSON.parse(row.value) as Bucket) : { count: 0, resetAt: now + windowMs };
    if (now >= bucket.resetAt) {
      bucket = { count: 0, resetAt: now + windowMs };
    }
    bucket.count += 1;

    await db
      .insert(siteSettings)
      .values({ key, value: JSON.stringify(bucket) })
      .onConflictDoUpdate({ target: siteSettings.key, set: { value: JSON.stringify(bucket) } });

    return bucket.count > max;
  } catch {
    return false;
  }
}

export function getClientIp(request: Request): string {
  // On Cloudflare, cf-connecting-ip is set by the edge and cannot be spoofed by the caller.
  // x-forwarded-for is client-controlled and only a fallback for local development.
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const forwarded = request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}
