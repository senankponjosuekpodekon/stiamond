export const CONSENT_KEY = "stiamond-cookie-consent";
export const CONSENT_EVENT = "stiamond-consent";

export function hasConsent(): boolean {
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

/** Sends a GA4 event. Does nothing until the visitor has accepted cookies. */
export function trackEvent(name: string, params: Record<string, string> = {}) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (hasConsent()) w.gtag?.("event", name, params);
}
