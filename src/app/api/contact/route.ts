import { ZodError } from "zod";
import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";
import { db } from "@/lib/db";
import { contactMessages } from "@/lib/db/schema";
import { sendContactNotification } from "@/lib/email";
import { logger } from "@/lib/logger";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    if (await isRateLimited("contact", getClientIp(request), 5, 60 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }
    const body = await request.json();
    const data = contactSchema.parse(body);

    if (process.env.DATABASE_URL) {
      await db.insert(contactMessages).values({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        company: data.company || null,
        projectType: data.projectType,
        message: data.message,
      });
    } else {
      console.log("Contact form submission (no DB):", data);
    }

    try {
      await sendContactNotification(data);
    } catch (emailError) {
      logger.error("Contact email notification failed", emailError, { email: data.email });
    }

    return NextResponse.json(
      { message: "Message sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    logger.apiError("/api/contact", "POST", error);
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Invalid form data" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
