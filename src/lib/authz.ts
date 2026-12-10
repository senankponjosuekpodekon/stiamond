import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { logger } from "@/lib/logger";

type DbUser = { id: string; email: string; role: string };

async function queryUserByEmail(email: string): Promise<DbUser | undefined> {
  const [user] = await db
    .select({ id: users.id, email: users.email, role: users.role })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  return user;
}

// The role is read from the database on every call, never from the session token,
// so that removing someone's admin role takes effect immediately.
// dbError is true when the lookup itself failed (cold Neon connection, timeout) —
// callers must NOT treat it as "not a user / not an admin".
export async function getCurrentUserWithStatus(): Promise<{ user: DbUser | null; dbError: boolean }> {
  const session = await auth();
  const email = session?.user?.email;
  if (!email || !process.env.DATABASE_URL) return { user: null, dbError: false };
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const user = await queryUserByEmail(email);
      return { user: user ?? null, dbError: false };
    } catch (error) {
      if (attempt === 1) {
        logger.error("Admin role lookup failed", error);
        return { user: null, dbError: true };
      }
    }
  }
  return { user: null, dbError: true };
}

export async function getCurrentUser() {
  const { user } = await getCurrentUserWithStatus();
  return user;
}

/** For API routes: returns an error response, or null when the caller is an admin. */
export async function denyUnlessAdmin(): Promise<NextResponse | null> {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return null;
}

/** For server actions. */
export async function assertAdmin(): Promise<void> {
  const user = await getCurrentUser();
  if (user?.role !== "admin") throw new Error("Forbidden");
}

/** For server pages: layouts alone do not protect the data a page renders. */
export async function requireAdminPage(): Promise<void> {
  const { user, dbError } = await getCurrentUserWithStatus();
  if (dbError) throw new Error("Role lookup failed — database unreachable");
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/app/dashboard");
}
