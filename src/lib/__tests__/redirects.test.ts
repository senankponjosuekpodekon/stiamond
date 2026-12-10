import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/redirects", async (orig) => orig());

describe("buildRedirects", () => {
  it("creates a permanent redirect for each language", async () => {
    const mod = await import("@/lib/redirects");
    mod.PERMANENT_REDIRECTS.push({ from: "/old", to: "/new" });
    const out = mod.buildRedirects();
    mod.PERMANENT_REDIRECTS.pop();
    expect(out).toEqual([
      { source: "/old", destination: "/new", permanent: true },
      { source: "/fr/old", destination: "/fr/new", permanent: true },
    ]);
  });
});
