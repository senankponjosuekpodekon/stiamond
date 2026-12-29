"use server";

import { db } from "@/lib/db";
import { invoices } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/authz";
import { revalidatePath } from "next/cache";
import { getProofBucket, validateProof, R2_PREFIX } from "@/lib/proof-storage";

export async function selectPaymentMethod(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Unauthorized");
  }

  if (!process.env.DATABASE_URL) {
    throw new Error("Service unavailable");
  }

  const invoiceId = formData.get("invoiceId") as string;
  const method = formData.get("method") as string;
  const paid = formData.get("paid") === "true";
  const reference = (formData.get("reference") as string) || null;
  const proof = formData.get("proof") as File | null;

  if (!invoiceId || !["bank", "crypto", "mobile", "other", "stripe"].includes(method)) {
    throw new Error("Invoice and method are required");
  }

  const [invoice] = await db
    .select({ userId: invoices.userId, status: invoices.status })
    .from(invoices)
    .where(eq(invoices.id, invoiceId))
    .limit(1);

  if (!invoice || (user.role !== "admin" && invoice.userId !== user.id)) {
    throw new Error("Invoice not found");
  }

  if (invoice.status === "paid") {
    throw new Error("Invoice already paid");
  }

  let paymentProofUrl: string | null = null;

  if (proof && proof.size > 0) {
    const bytes = new Uint8Array(await proof.arrayBuffer());
    const mime = validateProof(proof.name, bytes);
    if (!mime) {
      throw new Error("Proof must be a PDF or an image under 5 MB");
    }
    const bucket = getProofBucket();
    if (!bucket) {
      throw new Error("File storage unavailable");
    }
    const ext = proof.name.slice(proof.name.lastIndexOf(".")).toLowerCase();
    const key = `invoices/${invoiceId}/${crypto.randomUUID()}${ext}`;
    await bucket.put(key, bytes.buffer as ArrayBuffer, { httpMetadata: { contentType: mime } });
    paymentProofUrl = `${R2_PREFIX}${key}`;
  }

  const newStatus = paid ? "awaiting_payment" : "pending";
  const paidAt = paid ? new Date() : null;

  await db
    .update(invoices)
    .set({
      paymentMethod: method,
      paymentReference: reference,
      ...(paymentProofUrl && { paymentProofUrl }),
      status: newStatus,
      paidAt,
    })
    .where(eq(invoices.id, invoiceId));

  revalidatePath(`/app/invoices/${invoiceId}`);
}
