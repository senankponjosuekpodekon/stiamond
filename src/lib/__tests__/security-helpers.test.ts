import { describe, expect, it } from "vitest";
import { sanitizePostHtml } from "@/lib/sanitize";
import { passwordVersion } from "@/lib/auth/session-version";

describe("sanitizePostHtml", () => {
  it("removes scripts, event handlers and javascript: links", () => {
    const out = sanitizePostHtml(
      '<p onclick="x()">Hi</p><script>alert(1)</script><a href="javascript:alert(1)">l</a><img src=x onerror=alert(1)>'
    );
    expect(out).not.toMatch(/script|onclick|onerror|javascript:/i);
    expect(out).toContain("<p>Hi</p>");
  });
  it("keeps normal formatting and adds rel to links", () => {
    const out = sanitizePostHtml('<h2>T</h2><a href="https://stiamond.net">s</a>');
    expect(out).toContain("<h2>T</h2>");
    expect(out).toContain('rel="noopener noreferrer"');
  });
});

describe("passwordVersion", () => {
  it("is stable and changes with the hash", () => {
    expect(passwordVersion("a")).toBe(passwordVersion("a"));
    expect(passwordVersion("a")).not.toBe(passwordVersion("b"));
    expect(passwordVersion("a")).toHaveLength(16);
  });
});
