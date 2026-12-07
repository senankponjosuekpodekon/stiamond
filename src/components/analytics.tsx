"use client";

import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";
import { useEffect } from "react";
import { CONSENT_EVENT, hasConsent } from "@/lib/consent";

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const start = () => {
      if (!process.env.NEXT_PUBLIC_POSTHOG_KEY || !hasConsent()) return;
      posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://app.posthog.com",
        person_profiles: "identified_only",
        capture_pageview: true,
        capture_exceptions: true,
      });
    };
    start();
    window.addEventListener(CONSENT_EVENT, start);
    return () => window.removeEventListener(CONSENT_EVENT, start);
  }, []);

  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) {
    return <>{children}</>;
  }

  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
}
