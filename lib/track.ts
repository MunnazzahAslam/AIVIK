/**
 * Conversion events for Google Tag Manager. Each call pushes one event onto
 * the dataLayer; GTM decides what to send where, and Consent Mode (lib/gtm.ts)
 * keeps tags from setting cookies until the visitor accepts. Never put
 * personal data (names, emails, phone numbers, message text) in params.
 *
 * Events:
 * - generate_lead  { lead_source: "quote_form" | "chat", services? }
 * - cta_click      { cta_type: "quote" | "chat" | "booking", cta_location, service? }
 * - chat_open      { trigger: "launcher" | "nudge" | "ask_button" }
 */
export type TrackEvent = "generate_lead" | "cta_click" | "chat_open";

export function track(event: TrackEvent, params: Record<string, string | string[] | undefined> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
