import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X, Minus, Plus, Trash2, ClipboardList } from "lucide-react";
import { useQuote } from "@/lib/quote";
import { quoteLink, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const QuoteDrawer = () => {
  const { items, open, setOpen, setQty, remove, clear } = useQuote();
  const [extra, setExtra] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  if (!open) return null;
  const href = items.length ? quoteLink(items, extra) : waLink(extra.trim() ? `Olá! Vim pelo site da Rei do Lar e quero um orçamento:\n\n${extra.trim()}` : undefined);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Lista de orçamento">
      <div className="absolute inset-0 bg-navy-950/60 animate-fade-in" onClick={() => setOpen(false)} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-concrete-50 shadow-lift animate-slide-in">
        <div className="flex items-center justify-between bg-navy px-5 py-4 text-white">
          <div>
            <p className="eyebrow text-gold">Orçamento sem compromisso</p>
            <h2 className="font-display text-2xl font-extrabold uppercase">Minha lista</h2>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Fechar" className="rounded p-2 hover:bg-white/10">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="hazard-thin h-1" />

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="py-10 text-center">
              <ClipboardList className="mx-auto h-12 w-12 text-concrete-400" />
              <p className="mt-3 font-semibold text-navy">Sua lista está vazia</p>
              <p className="mt-1 text-sm text-concrete-600">
                Toque em "Adicionar à lista" nos produtos e mande tudo de uma vez no WhatsApp.
              </p>
              <Link to="/produtos" onClick={() => setOpen(false)} className="btn-navy mt-5 h-11 px-6">
                Ver produtos
              </Link>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-3 rounded-md border border-concrete-200 bg-white p-2.5">
                  <img src={product.images[0]} alt="" className="h-16 w-16 shrink-0 rounded object-contain" />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-semibold leading-snug text-navy">{product.name}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded border border-concrete-200">
                        <button onClick={() => setQty(product.id, qty - 1)} aria-label="Diminuir" className="p-1.5 text-navy hover:bg-concrete-50">
                          <Minus className="h-4 w-4" />
                        </button>
                        <input
                          value={qty}
                          onChange={(e) => setQty(product.id, parseInt(e.target.value.replace(/\D/g, "")) || 1)}
                          inputMode="numeric"
                          aria-label="Quantidade"
                          className="w-10 text-center text-sm font-semibold text-navy focus:outline-none"
                        />
                        <button onClick={() => setQty(product.id, qty + 1)} aria-label="Aumentar" className="p-1.5 text-navy hover:bg-concrete-50">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button onClick={() => remove(product.id)} aria-label="Remover" className="p-1.5 text-concrete-400 hover:text-brick">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <label className="mt-5 block">
            <span className="text-sm font-semibold text-navy">Precisa de algo que não está no site?</span>
            <textarea
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              rows={3}
              placeholder="Ex.: 10 sacos de cimento, 3 m de tubo 25 mm…"
              className="mt-1.5 w-full rounded border border-concrete-200 bg-white p-3 text-sm text-navy placeholder:text-concrete-400 focus:border-navy focus:outline-none"
            />
          </label>
        </div>

        <div className="border-t border-concrete-200 bg-white p-4">
          <a
            href={href}
            data-origem="lista-orcamento"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-zap w-full py-3.5 text-base"
          >
            <WhatsAppIcon className="h-5 w-5" /> Enviar lista no WhatsApp
          </a>
          <p className="mt-2 text-center text-xs text-concrete-600">
            A mensagem já vai pronta com os itens e quantidades.
          </p>
          {items.length > 0 && (
            <button onClick={clear} className="mx-auto mt-2 block text-xs font-semibold text-concrete-600 underline hover:text-brick">
              Limpar lista
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};

export default QuoteDrawer;
