import { createHash } from "node:crypto";

// A short fingerprint of the password hash. Stored in the session token at login;
// when the password changes the fingerprint changes and older sessions stop working.
export function passwordVersion(passwordHash: string): string {
  return createHash("sha256").update(passwordHash).digest("hex").slice(0, 16);
}
