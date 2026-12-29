import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { invoices } from "@/lib/db/schema";
import { getCurrentUser } from "@/lib/authz";
import { getProofBucket, R2_PREFIX } from "@/lib/proof-storage";

// Private download of a payment proof: only the invoice owner or an admin.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ invoiceId: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { invoiceId } = await params;
  const [invoice] = await db
    .select({ userId: invoices.userId, proof: invoices.paymentProofUrl })
    .from(invoices)
    .where(eq(invoices.id, invoiceId))
    .limit(1);

  if (!invoice || (user.role !== "admin" && invoice.userId !== user.id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (!invoice.proof?.startsWith(R2_PREFIX)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const bucket = getProofBucket();
  if (!bucket) return NextResponse.json({ error: "Storage unavailable" }, { status: 503 });

  const object = await bucket.get(invoice.proof.slice(R2_PREFIX.length));
  if (!object) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return new Response(object.body, {
    headers: {
      "Content-Type": object.httpMetadata?.contentType ?? "application/octet-stream",
      "Content-Disposition": "inline",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src 'self' data:; sandbox",
    },
  });
}
