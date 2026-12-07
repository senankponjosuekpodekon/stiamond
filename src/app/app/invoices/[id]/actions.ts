"use server";

import { db } from "@/lib/db";
import { invoices } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/authz";
import { revalidatePath } from "next/cache";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "invoices");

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
    const ext = path.extname(proof.name).toLowerCase();
    if (![".pdf", ".png", ".jpg", ".jpeg", ".webp"].includes(ext) || proof.size > 5 * 1024 * 1024) {
      throw new Error("Proof must be a PDF or an image under 5 MB");
    }
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const filename = `${crypto.randomUUID()}${ext}`;
    const buffer = Buffer.from(await proof.arrayBuffer());
    await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);
    paymentProofUrl = `/uploads/invoices/${filename}`;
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
