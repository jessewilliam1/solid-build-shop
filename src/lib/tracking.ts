import { storeConfig } from "@/data/store";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function loadMetaPixel(id: string) {
  /* eslint-disable */
  (function (f: any, b: Document, e: string, v: string) {
    if (f.fbq) return;
    const n: any = (f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    const t = b.createElement(e) as HTMLScriptElement;
    t.async = true; t.src = v;
    b.head.appendChild(t);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq?.("init", id);
  window.fbq?.("track", "PageView");
}

function loadGA4(id: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer!.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id);
}

/** Conta cada clique em link de WhatsApp (Pixel "Contact" + evento GA4 "clique_whatsapp"). */
export function initTracking() {
  if (storeConfig.metaPixelId) loadMetaPixel(storeConfig.metaPixelId);
  if (storeConfig.ga4Id) loadGA4(storeConfig.ga4Id);

  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement | null)?.closest?.('a[href*="wa.me"]') as HTMLAnchorElement | null;
    if (!a) return;
    const origem = a.dataset.origem || "site";
    window.fbq?.("track", "Contact", { content_name: origem });
    window.gtag?.("event", "clique_whatsapp", { origem, pagina: location.pathname });
  });
}

export function trackPageView() {
  window.fbq?.("track", "PageView");
}
