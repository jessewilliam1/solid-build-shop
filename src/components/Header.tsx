import { useEffect, useState, type FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Menu, X, Search, MapPin, Instagram, ClipboardList, Phone } from "lucide-react";
import { storeConfig } from "@/data/store";
import { categories } from "@/data/categories";
import { useQuote } from "@/lib/quote";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";
import logo from "@/assets/logo.webp";

const nav = [
  { label: "Todos os produtos", to: "/produtos" },
  ...categories.map((c) => ({ label: c.name, to: `/produtos?categoria=${c.id}` })),
  { label: "Calculadora de obra", to: "/calculadora" },
  { label: "Sobre a loja", to: "/sobre" },
  { label: "Dúvidas", to: "/faq" },
  { label: "Contato", to: "/contato" },
];

function SearchBox({ onDone, className = "" }: { onDone?: () => void; className?: string }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("busca") ?? "");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate(q.trim() ? `/produtos?busca=${encodeURIComponent(q.trim())}` : "/produtos");
    onDone?.();
  };
  return (
    <form onSubmit={submit} role="search" className={`flex h-11 overflow-hidden rounded border-2 border-navy bg-white ${className}`}>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar tomada, sifão, ralo, assento…"
        aria-label="Buscar produtos"
        className="min-w-0 flex-1 px-3 text-[15px] text-navy placeholder:text-concrete-400 focus:outline-none"
      />
      <button type="submit" aria-label="Buscar" className="flex w-12 items-center justify-center bg-navy text-white hover:bg-navy-700">
        <Search className="h-5 w-5" />
      </button>
    </form>
  );
}

const Header = () => {
  const [open, setOpen] = useState(false);
  const { count, setOpen: openQuote, bump } = useQuote();
  const location = useLocation();
  const [pulse, setPulse] = useState(false);

  useEffect(() => setOpen(false), [location.pathname, location.search]);
  useEffect(() => {
    if (!bump) return;
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 400);
    return () => clearTimeout(t);
  }, [bump]);

  const isActive = (to: string) => {
    const [path, qs] = to.split("?");
    if (location.pathname !== path) return false;
    const cat = new URLSearchParams(location.search).get("categoria");
    const want = qs ? new URLSearchParams(qs).get("categoria") : null;
    return path !== "/produtos" || cat === want;
  };

  return (
    <>
    {/* Barra de topo */}
      <div className="hidden bg-navy-950 text-[13px] text-white/75 md:block">
        <div className="container flex h-9 items-center justify-between">
          <a href={storeConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white">
            <MapPin className="h-3.5 w-3.5 text-gold" /> {storeConfig.contact.addressShort} · Manaus – AM
          </a>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-gold" /> {storeConfig.contact.phone}</span>
            <a href={storeConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white">
              <Instagram className="h-3.5 w-3.5 text-gold" /> {storeConfig.social.instagramHandle}
            </a>
          </div>
        </div>
      </div>

    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_rgba(14,30,71,.08)]">
      {/* Linha principal */}
      <div className="container flex items-center gap-4 py-2.5 lg:gap-8 lg:py-3">
        <button
          className="-ml-1 rounded p-2 text-navy lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <Link to="/" className="shrink-0" aria-label="Rei do Lar – página inicial">
          <img src={logo} alt="Rei do Lar Materiais de Construção" className="h-14 w-auto lg:h-[72px]" width={111} height={72} />
        </Link>

        <SearchBox className="hidden flex-1 md:flex" />

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <a
            href={waLink()}
            data-origem="header"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2.5 rounded px-2 py-1 xl:flex"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-zap-50 text-zap">
              <WhatsAppIcon className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-[12px] text-concrete-600">Orçamento no WhatsApp</span>
              <span className="block font-display text-lg font-bold text-navy">{storeConfig.contact.whatsappDisplay}</span>
            </span>
          </a>
          <button
            onClick={() => openQuote(true)}
            className="relative flex items-center gap-2 rounded border-2 border-navy px-3 py-2 font-display text-[15px] font-bold uppercase tracking-wide text-navy hover:bg-navy hover:text-white"
            aria-label={`Lista de orçamento, ${count} itens`}
          >
            <ClipboardList className="h-5 w-5" />
            <span className="hidden sm:inline">Minha lista</span>
            <span
              className={`flex h-6 min-w-6 items-center justify-center rounded-full bg-brick px-1.5 font-sans text-xs font-bold text-white ${pulse ? "animate-pop" : ""}`}
            >
              {count}
            </span>
          </button>
        </div>
      </div>

      <div className="container pb-3 md:hidden">
        <SearchBox />
      </div>

      {/* Navegação por departamento (desktop) */}
      <nav className="hidden bg-navy lg:block" aria-label="Departamentos">
        <div className="container flex h-11 items-center gap-1">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={() =>
                `relative px-3 py-2.5 font-display text-[15px] font-semibold uppercase tracking-wide transition-colors ${
                  isActive(n.to) ? "text-gold" : "text-white/85 hover:text-white"
                }`
              }
            >
              {n.label}
              {isActive(n.to) && <span className="absolute inset-x-3 bottom-0 h-[3px] bg-gold" />}
            </NavLink>
          ))}
        </div>
      </nav>
      <div className="hazard-thin h-1" />

      {/* Menu mobile */}
      {open && (
        <div className="fixed inset-0 top-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-950/60 animate-fade-in" onClick={() => setOpen(false)} />
          <nav className="absolute inset-y-0 left-0 flex w-[84%] max-w-sm flex-col bg-white shadow-lift">
            <div className="flex items-center justify-between border-b border-concrete-100 p-4">
              <img src={logo} alt="Rei do Lar" className="h-11 w-auto" />
              <button onClick={() => setOpen(false)} aria-label="Fechar menu" className="p-2 text-navy">
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              <Link to="/" className="block px-5 py-3 font-display text-lg font-bold uppercase text-navy">Início</Link>
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`block px-5 py-3 font-display text-lg font-bold uppercase ${isActive(n.to) ? "bg-gold-100 text-navy" : "text-navy"}`}
                >
                  {n.label}
                </Link>
              ))}
            </div>
            <div className="border-t border-concrete-100 p-4">
              <a href={waLink()} data-origem="menu-mobile" target="_blank" rel="noopener noreferrer" className="btn-zap h-12 w-full text-base">
                <WhatsAppIcon className="h-5 w-5" /> Falar no WhatsApp
              </a>
              <p className="mt-3 text-center text-sm text-concrete-600">{storeConfig.contact.addressShort}</p>
            </div>
          </nav>
        </div>
      )}
    </header>
    </>
  );
};

export default Header;
