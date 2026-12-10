import { denyUnlessAdmin } from "@/lib/authz";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { auth } from "@/lib/auth";
import { logger } from "@/lib/logger";

export const runtime = "nodejs";

// Only these keys are public. The table also holds internal data such as login attempts.
const PUBLIC_KEYS = ["contact_email", "contact_phone", "contact_location", "whatsapp_number", "booking_url"];
const EDITABLE_KEYS = [...PUBLIC_KEYS, "payment_methods"];

export async function GET() {
  try {
    const settings = await db.select().from(siteSettings);
    const map: Record<string, string> = {};
    for (const s of settings) {
      if (PUBLIC_KEYS.includes(s.key)) map[s.key] = s.value;
    }
    return NextResponse.json({ settings: map });
  } catch (error) {
    logger.apiError("/api/settings", "GET", error);
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;

  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { settings } = body as { settings: Record<string, string> };

    if (
      !settings ||
      typeof settings !== "object" ||
      Object.entries(settings).some(([k, v]) => !EDITABLE_KEYS.includes(k) || typeof v !== "string")
    ) {
      return NextResponse.json({ error: "Invalid settings" }, { status: 400 });
    }

    const wa = settings.whatsapp_number;
    if (wa !== undefined && wa.trim()) {
      const digits = wa.replace(/[^\d]/g, "");
      // wa.me links need the full international format — a local number without
      // country code (leading 0) silently breaks the chat link.
      if (!digits || digits.startsWith("0") || digits.length < 8 || digits.length > 15) {
        return NextResponse.json(
          { error: "WhatsApp number must be in international format with country code (e.g. 2290162937964)" },
          { status: 400 }
        );
      }
    }

    const booking = settings.booking_url;
    if (booking !== undefined && booking.trim()) {
      try {
        const url = new URL(booking.trim());
        if (url.protocol !== "https:" || !url.hostname.includes(".")) throw new Error("invalid");
      } catch {
        return NextResponse.json({ error: "Booking URL must be a valid https URL" }, { status: 400 });
      }
    }

    for (const [key, value] of Object.entries(settings)) {
      const [existing] = await db
        .select()
        .from(siteSettings)
        .where(eq(siteSettings.key, key))
        .limit(1);

      if (existing) {
        await db
          .update(siteSettings)
          .set({ value, updatedAt: new Date() })
          .where(eq(siteSettings.key, key));
      } else {
        await db.insert(siteSettings).values({ key, value });
      }
    }

    return NextResponse.json({ message: "Settings updated" });
  } catch (error) {
    logger.apiError("/api/settings", "PATCH", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
