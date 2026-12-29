import { describe, expect, it } from "vitest";
import { validateProof, MAX_PROOF_BYTES } from "./proof-storage";

const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2, 3]);

describe("validateProof", () => {
  it("accepts a real PNG", () => {
    expect(validateProof("recu.PNG", png)).toBe("image/png");
  });
  it("rejects a wrong extension", () => {
    expect(validateProof("recu.exe", png)).toBeNull();
  });
  it("rejects content that does not match the extension", () => {
    expect(validateProof("recu.pdf", png)).toBeNull();
  });
  it("rejects empty and oversized files", () => {
    expect(validateProof("a.png", new Uint8Array())).toBeNull();
    const big = new Uint8Array(MAX_PROOF_BYTES + 1);
    big.set(png);
    expect(validateProof("a.png", big)).toBeNull();
  });
});
