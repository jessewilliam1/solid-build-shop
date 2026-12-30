import { storeConfig } from "@/data/store";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/* Banco de cliques (Supabase). Painel: /painel/ */
const CLIQUES_URL = "https://teuhtwgxsrzfygkmotgb.supabase.co/rest/v1/cliques";
const CLIQUES_KEY = "sb_publishable_cNHqrfde9fquJ4X9ivAQgA__dJ0WBC_";
const ORIGENS_COM_PRODUTO = ["card-produto", "pagina-produto", "barra-mobile-produto", "lista-orcamento"];

function lerProdutos(href: string, origem: string) {
  if (!ORIGENS_COM_PRODUTO.includes(origem)) return { produtos: [] as string[], itens: 0 };
  let texto = "";
  try {
    texto = new URL(href).searchParams.get("text") ?? "";
  } catch {
    return { produtos: [], itens: 0 };
  }
  const produtos: string[] = [];
  let itens = 0;
  for (const linha of texto.split("\n")) {
    const m = linha.match(/^•\s*(\d+)x\s+(.+?)(\s+\([^)]*\))?$/);
    if (m) {
      itens += parseInt(m[1], 10);
      produtos.push(m[2].slice(0, 120));
    }
  }
  return { produtos: produtos.slice(0, 60), itens };
}

function registrarClique(href: string, origem: string) {
  const { produtos, itens } = lerProdutos(href, origem);
  try {
    fetch(CLIQUES_URL, {
      method: "POST",
      keepalive: true,
      headers: {
        apikey: CLIQUES_KEY,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ origem: origem.slice(0, 60), pagina: location.pathname.slice(0, 200), produtos, itens }),
    }).catch(() => {});
  } catch {
    /* nunca atrapalha o clique */
  }
  window.fbq?.("track", "Contact", { content_name: origem });
  window.gtag?.("event", "clique_whatsapp", { origem, pagina: location.pathname });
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

/** Registra cada clique em link de WhatsApp: banco de cliques + Pixel "Contact" + GA4 (se configurados). */
export function initTracking() {
  if (storeConfig.metaPixelId) loadMetaPixel(storeConfig.metaPixelId);
  if (storeConfig.ga4Id) loadGA4(storeConfig.ga4Id);

  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement | null)?.closest?.('a[href*="wa.me"]') as HTMLAnchorElement | null;
    if (!a) return;
    registrarClique(a.href, a.dataset.origem || "site");
  });

  // O formulário de contato abre o WhatsApp por window.open
  const abrir = window.open.bind(window);
  window.open = ((url?: string | URL, ...rest: unknown[]) => {
    const u = String(url ?? "");
    if (u.includes("wa.me")) registrarClique(u, "formulario-contato");
    return abrir(url as string, ...(rest as [string?, string?]));
  }) as typeof window.open;
}

export function trackPageView() {
  window.fbq?.("track", "PageView");
}
