import { getCloudflareContext } from "@opennextjs/cloudflare";

// Minimal shape of the R2 bucket binding, to avoid depending on workers-types.
export interface ProofBucket {
  put(
    key: string,
    value: ArrayBuffer,
    options?: { httpMetadata?: { contentType?: string } }
  ): Promise<unknown>;
  get(
    key: string
  ): Promise<{ body: ReadableStream; httpMetadata?: { contentType?: string } } | null>;
}

export const R2_PREFIX = "r2:";
export const MAX_PROOF_BYTES = 5 * 1024 * 1024;

const TYPES: Record<string, { mime: string; magic: number[][] }> = {
  ".pdf": { mime: "application/pdf", magic: [[0x25, 0x50, 0x44, 0x46]] },
  ".png": { mime: "image/png", magic: [[0x89, 0x50, 0x4e, 0x47]] },
  ".jpg": { mime: "image/jpeg", magic: [[0xff, 0xd8, 0xff]] },
  ".jpeg": { mime: "image/jpeg", magic: [[0xff, 0xd8, 0xff]] },
  ".webp": { mime: "image/webp", magic: [[0x52, 0x49, 0x46, 0x46]] },
};

/** Returns the MIME type to store, or null when the file is not an accepted proof. */
export function validateProof(name: string, bytes: Uint8Array): string | null {
  const dot = name.lastIndexOf(".");
  const ext = dot >= 0 ? name.slice(dot).toLowerCase() : "";
  const type = TYPES[ext];
  if (!type || bytes.byteLength === 0 || bytes.byteLength > MAX_PROOF_BYTES) return null;
  const ok = type.magic.some((sig) => sig.every((b, i) => bytes[i] === b));
  return ok ? type.mime : null;
}

export function getProofBucket(): ProofBucket | null {
  try {
    const env = getCloudflareContext().env as unknown as { PROOFS?: ProofBucket };
    return env.PROOFS ?? null;
  } catch {
    return null;
  }
}
