import { describe, expect, it, vi, beforeEach } from "vitest";

const state = vi.hoisted(() => ({ session: null as unknown, role: "client" }));

vi.mock("@/lib/auth", () => ({ auth: async () => state.session }));
vi.mock("@/lib/db", () => ({
  db: {
    select: () => ({
      from: () => ({ where: () => ({ limit: async () => [{ id: "1", email: "a@b.c", role: state.role }] }) }),
    }),
  },
}));

import { assertAdmin, denyUnlessAdmin } from "@/lib/authz";

describe("admin access", () => {
  beforeEach(() => {
    vi.stubEnv("DATABASE_URL", "postgresql://test");
    state.session = { user: { email: "a@b.c" } };
  });

  it("rejects visitors", async () => {
    state.session = null;
    expect((await denyUnlessAdmin())?.status).toBe(401);
  });

  it("rejects signed-in clients", async () => {
    state.role = "client";
    expect((await denyUnlessAdmin())?.status).toBe(403);
    await expect(assertAdmin()).rejects.toThrow("Forbidden");
  });

  it("lets admins through", async () => {
    state.role = "admin";
    expect(await denyUnlessAdmin()).toBeNull();
  });
});
