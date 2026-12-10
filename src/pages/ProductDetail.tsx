import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronRight, Minus, Plus, Check, ClipboardList, Truck, CreditCard, ShieldCheck } from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/Icons";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { productPriceLink } from "@/lib/whatsapp";
import { useQuote } from "@/lib/quote";
import { useTitle } from "@/lib/useTitle";
import NotFound from "./NotFound";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { add, setOpen } = useQuote();
  useTitle(product?.name);

  useEffect(() => {
    setImg(0);
    setQty(1);
    setAdded(false);
  }, [id]);

  if (!product) return <NotFound />;

  const cat = categories.find((c) => c.id === product.category);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const priceHref = productPriceLink(product, qty);

  const addToList = () => {
    add(product.id, qty);
    setAdded(true);
  };

  return (
    <Layout hideFloat>
      <div className="border-b border-concrete-200 bg-white">
        <nav className="container flex items-center gap-1 overflow-hidden whitespace-nowrap py-3 text-[13px] text-concrete-600" aria-label="Você está em">
          <Link to="/" className="hover:text-navy">Início</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <Link to="/produtos" className="hover:text-navy">Produtos</Link>
          {cat && (
            <>
              <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              <Link to={`/produtos?categoria=${cat.id}`} className="hover:text-navy">{cat.name}</Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate text-navy">{product.name}</span>
        </nav>
      </div>

      <section className="container py-6 md:py-10">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          {/* Galeria */}
          <div className="lg:sticky lg:top-[150px] lg:self-start">
            <div className="relative aspect-square overflow-hidden rounded-md border border-concrete-200 bg-white p-8">
              {product.badge && (
                <span className="absolute left-0 top-4 bg-gold px-3 py-1 font-display text-sm font-bold uppercase tracking-wider text-navy">
                  {product.badge}
                </span>
              )}
              <img src={product.images[img]} alt={product.name} className="h-full w-full object-contain" />
            </div>
            {product.images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
                {product.images.map((src, i) => (
                  <button
                    key={src + i}
                    onClick={() => setImg(i)}
                    aria-label={`Ver imagem ${i + 1}`}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded border-2 bg-white p-1.5 transition-colors ${
                      i === img ? "border-navy" : "border-concrete-200 hover:border-concrete-400"
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
            <p className="mt-2 text-xs text-concrete-400">Imagens ilustrativas do fabricante.</p>
          </div>

          {/* Informações */}
          <div>
            <p className="eyebrow text-royal">{product.brand}</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold uppercase leading-[1] text-navy md:text-[2.6rem]">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-concrete-600">Vendido por: {product.unit.toLowerCase()}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-concrete-800">{product.shortDescription}</p>

            {/* Caixa de compra */}
            <div className="mt-6 rounded-md border-2 border-navy bg-white p-5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-display text-2xl font-extrabold uppercase text-navy">Preço sob consulta</p>
                <span className="text-xs font-semibold uppercase tracking-wide text-zap">Resposta no WhatsApp</span>
              </div>
              <p className="mt-1 text-sm text-concrete-600">Valor atualizado e condição pelo volume que você precisa.</p>

              <div className="mt-5 flex items-center gap-3">
                <span className="text-sm font-semibold text-navy">Quantidade</span>
                <div className="flex items-center rounded border border-concrete-200">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Diminuir" className="p-2.5 text-navy hover:bg-concrete-50">
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Math.min(9999, parseInt(e.target.value.replace(/\D/g, "")) || 1)))}
                    inputMode="numeric"
                    aria-label="Quantidade"
                    className="w-14 text-center font-semibold text-navy focus:outline-none"
                  />
                  <button onClick={() => setQty((q) => Math.min(9999, q + 1))} aria-label="Aumentar" className="p-2.5 text-navy hover:bg-concrete-50">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <a
                href={priceHref}
                data-origem="pagina-produto"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-zap mt-5 h-14 w-full text-[17px]"
              >
                <WhatsAppIcon className="h-6 w-6" /> Consultar preço no WhatsApp
              </a>
              {added ? (
                <button onClick={() => setOpen(true)} className="btn mt-2.5 h-12 w-full bg-gold-100 text-navy">
                  <Check className="h-5 w-5" /> Adicionado · ver minha lista
                </button>
              ) : (
                <button onClick={addToList} className="btn-outline mt-2.5 h-12 w-full">
                  <ClipboardList className="h-5 w-5" /> Adicionar à lista de orçamento
                </button>
              )}
            </div>

            <ul className="mt-4 grid gap-2 text-sm text-concrete-800 sm:grid-cols-3">
              <li className="flex items-center gap-2"><Truck className="h-5 w-5 text-brick" /> Entrega em Manaus</li>
              <li className="flex items-center gap-2"><CreditCard className="h-5 w-5 text-brick" /> Cartão, PIX e dinheiro</li>
              <li className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-brick" /> Garantia do fabricante</li>
            </ul>

            {/* Detalhes */}
            <div className="mt-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold uppercase text-navy">Descrição</h2>
                <p className="mt-2 leading-relaxed text-concrete-800">{product.fullDescription}</p>
              </div>

              {(product.application?.length || product.benefits?.length) && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {product.application?.length ? (
                    <div className="rounded-md bg-white p-4 ring-1 ring-concrete-200">
                      <h3 className="font-display text-lg font-bold uppercase text-navy">Onde usar</h3>
                      <ul className="mt-2 space-y-1.5 text-[15px]">
                        {product.application.map((a) => (
                          <li key={a} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-zap" /> {a}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {product.benefits?.length ? (
                    <div className="rounded-md bg-white p-4 ring-1 ring-concrete-200">
                      <h3 className="font-display text-lg font-bold uppercase text-navy">Vantagens</h3>
                      <ul className="mt-2 space-y-1.5 text-[15px]">
                        {product.benefits.map((b) => (
                          <li key={b} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-zap" /> {b}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              )}

              {product.specs && (
                <div>
                  <h2 className="font-display text-xl font-bold uppercase text-navy">Especificações técnicas</h2>
                  <dl className="mt-3 overflow-hidden rounded-md ring-1 ring-concrete-200">
                    {product.specs.map((s, i) => (
                      <div key={s.label} className={`grid grid-cols-[40%_1fr] gap-3 px-4 py-2.5 text-[15px] ${i % 2 ? "bg-concrete-50" : "bg-white"}`}>
                        <dt className="text-concrete-600">{s.label}</dt>
                        <dd className="font-semibold text-navy">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-12">
          <div className="container">
            <h2 className="section-title text-3xl">Mais em {cat?.name ?? "produtos"}</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Barra fixa mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-concrete-200 bg-white p-3 shadow-[0_-6px_20px_-10px_rgba(14,30,71,.3)] lg:hidden">
        <button onClick={addToList} aria-label="Adicionar à lista" className="btn-outline h-12 w-12 shrink-0">
          {added ? <Check className="h-5 w-5 text-zap" /> : <ClipboardList className="h-5 w-5" />}
        </button>
        <a href={priceHref} data-origem="barra-mobile-produto" target="_blank" rel="noopener noreferrer" className="btn-zap h-12 flex-1 text-base">
          <WhatsAppIcon className="h-5 w-5" /> Consultar preço
        </a>
      </div>
      <div className="h-20 lg:hidden" />
    </Layout>
  );
};

export default ProductDetail;
