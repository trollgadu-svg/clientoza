export const analyticsConsentKey = "clientoza_analytics_consent";

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, parameters: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  try { if (window.localStorage.getItem(analyticsConsentKey) !== "granted") return; }
  catch { return; }
  window.gtag?.("event", name, parameters);
}
