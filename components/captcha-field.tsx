"use client";

import { useEffect, useRef } from "react";

type HCaptchaApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => number;
  reset: (widgetId: number) => void;
  remove?: (widgetId: number) => void;
};

declare global {
  interface Window {
    hcaptcha?: HCaptchaApi;
    clientozaCaptchaLoaded?: () => void;
  }
}

let captchaPromise: Promise<HCaptchaApi> | null = null;

function loadCaptcha(): Promise<HCaptchaApi> {
  if (window.hcaptcha) return Promise.resolve(window.hcaptcha);
  if (captchaPromise) return captchaPromise;
  captchaPromise = new Promise((resolve, reject) => {
    window.clientozaCaptchaLoaded = () => {
      if (window.hcaptcha) resolve(window.hcaptcha);
      else reject(new Error("hCaptcha did not initialise"));
    };
    const script = document.createElement("script");
    script.src = "https://js.hcaptcha.com/1/api.js?onload=clientozaCaptchaLoaded&render=explicit&recaptchacompat=off";
    script.async = true;
    script.onerror = () => { captchaPromise = null; script.remove(); reject(new Error("hCaptcha could not load")); };
    document.head.appendChild(script);
  });
  return captchaPromise;
}

export function CaptchaField({ compact, onVerify, resetRef }: {
  compact: boolean;
  onVerify: (token: string) => void;
  resetRef: React.MutableRefObject<(() => void) | null>;
}) {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let active = true;
    let widgetId: number | null = null;
    let api: HCaptchaApi | null = null;
    loadCaptcha().then(loaded => {
      if (!active || !container.current) return;
      api = loaded;
      widgetId = loaded.render(container.current, {
        sitekey: "50b2fe65-b00b-4b9e-ad62-3ba471098be2",
        size: compact ? "compact" : "normal",
        callback: onVerify,
        "expired-callback": () => onVerify(""),
        "error-callback": () => onVerify(""),
      });
      resetRef.current = () => { if (widgetId !== null) loaded.reset(widgetId); };
    }).catch(() => { if (active) onVerify(""); });
    return () => {
      active = false;
      resetRef.current = null;
      if (api && widgetId !== null) api.remove?.(widgetId);
    };
  }, [compact, onVerify, resetRef]);
  return <div ref={container} className="h-captcha" aria-label="Spam protection check"/>;
}
