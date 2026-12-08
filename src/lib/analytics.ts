// src/lib/analytics.ts — privacy-safe client analytics events.
//
// Events are pushed to window.dataLayer (GTM/GA4-compatible). Nothing is sent
// anywhere until a tag manager is installed, so this adds no third-party
// requests by itself. Only whitelisted, non-personal props are kept: the
// tarot question, emails, card names and reading text are NEVER collected.

export type AnalyticsEvent =
  | "page_view"
  | "reading_started"
  | "reading_completed"
  | "checkout_started"
  | "payment_completed"
  | "limit_reached"
  | "restore_access"
  | "share_clicked"
  | "signup"
  | "membership_started";

type Props = {
  topic?: string;
  plan?: string;
  method?: string;
  success?: boolean;
  source?: string;
};

const ALLOWED_KEYS: (keyof Props)[] = ["topic", "plan", "method", "success", "source"];

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: AnalyticsEvent, props: Props = {}): void {
  if (typeof window === "undefined") return;
  try {
    const safe: Record<string, unknown> = { event };
    for (const k of ALLOWED_KEYS) {
      const v = props[k];
      if (typeof v === "string") safe[k] = v.slice(0, 40);
      else if (typeof v === "boolean") safe[k] = v;
    }
    (window.dataLayer = window.dataLayer || []).push(safe);
    if (process.env.NODE_ENV !== "production") console.debug("[analytics]", safe);
  } catch {
    /* analytics must never break the app */
  }
}
