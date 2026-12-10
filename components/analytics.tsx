"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { analyticsConsentKey, trackEvent } from "@/lib/analytics";
import { contact } from "@/lib/site";

type Choice = "loading" | "pending" | "granted" | "denied";

export function Analytics() {
  const [choice, setChoice] = useState<Choice>("loading");
  const pathname = usePathname();
  const measurementId = contact.gaMeasurementId;

  useEffect(() => {
    if (!measurementId) return;
    let stored: string | null = null;
    try { stored = window.localStorage.getItem(analyticsConsentKey); } catch { /* Storage may be unavailable. */ }
    setChoice(stored === "granted" || stored === "denied" ? stored : "pending");
    const show = () => setChoice("pending");
    window.addEventListener("clientoza:analytics-settings", show);
    return () => window.removeEventListener("clientoza:analytics-settings", show);
  }, [measurementId]);

  useEffect(() => {
    if (!measurementId || choice !== "granted") return;
    if (!window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = (...args: unknown[]) => { window.dataLayer?.push(args); };
      window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      window.gtag("js", new Date());
      window.gtag("config", measurementId, { send_page_view: false });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      document.head.appendChild(script);
    } else {
      window.gtag("consent", "update", { analytics_storage: "granted" });
    }
    window.gtag("event", "page_view", { page_path: pathname, page_location: window.location.href });
  }, [choice, measurementId, pathname]);

  useEffect(() => {
    if (!measurementId || choice !== "granted") return;
    const click = (event: MouseEvent) => {
      const element = event.target;
      if (!(element instanceof Element)) return;
      const anchor = element.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("mailto:")) trackEvent("email_click", { link_location: window.location.pathname });
      else if (href.startsWith("https://wa.me/")) trackEvent("whatsapp_click", { link_location: window.location.pathname });
      else if (/^\/contact(?:\/|\?|$)/.test(href) || href === "#local-enquiry") trackEvent("consultation_cta_click", { link_location: window.location.pathname });
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [choice, measurementId]);

  function save(value: "granted" | "denied") {
    try { window.localStorage.setItem(analyticsConsentKey, value); } catch { /* Choice still applies for this page. */ }
    if (value === "denied") window.gtag?.("consent", "update", { analytics_storage: "denied" });
    setChoice(value);
  }

  if (!measurementId || choice !== "pending") return null;
  return <div className="analytics-consent" role="dialog" aria-label="Analytics choice" aria-modal="false"><h2>Help us improve this site?</h2><p>With your permission, we use Google Analytics to understand visits and enquiry actions. It stays off unless you accept.</p><div><button type="button" className="button button-primary" onClick={() => save("granted")}>Allow analytics</button><button type="button" className="button button-outline" onClick={() => save("denied")}>No thanks</button></div></div>;
}

export function AnalyticsSettingsButton() {
  if (!contact.gaMeasurementId) return null;
  return <button type="button" className="footer-analytics-button" onClick={() => window.dispatchEvent(new Event("clientoza:analytics-settings"))}>Analytics settings</button>;
}
