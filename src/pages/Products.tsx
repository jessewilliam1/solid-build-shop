import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { X, SearchX } from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import PageHero from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/Icons";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { waLink } from "@/lib/whatsapp";
import { useTitle } from "@/lib/useTitle";
import loja from "@/assets/loja.webp";

const brands = [...new Set(products.map((p) => p.brand))].sort();
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const Products = () => {
  const [params, setParams] = useSearchParams();
  const cat = params.get("categoria") ?? "";
  const brand = params.get("marca") ?? "";
  const q = params.get("busca") ?? "";
  const sort = params.get("ordem") ?? "destaque";

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    let r = [...products];
    if (cat) r = r.filter((p) => p.category === cat);
    if (brand) r = r.filter((p) => p.brand === brand);
    if (q) {
      const terms = norm(q).split(/\s+/).filter(Boolean);
      r = r.filter((p) => {
        const hay = norm(`${p.name} ${p.brand} ${p.shortDescription}`);
        return terms.every((t) => hay.includes(t));
      });
    }
    if (sort === "az") r.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    else r.sort((a, b) => Number(b.featured) - Number(a.featured));
    return r;
  }, [cat, brand, q, sort]);

  const catName = categories.find((c) => c.id === cat)?.name;
  const title = q ? `Busca: “${q}”` : catName ?? (brand ? `Produtos ${brand}` : "Todos os produtos");
  useTitle(catName ?? "Produtos");

  const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
    <button
      onClick={onClick}
      className={`shrink-0 rounded border px-3.5 py-2 text-sm font-semibold transition-colors ${
        active ? "border-navy bg-navy text-white" : "border-concrete-200 bg-white text-navy hover:border-navy"
      }`}
    >
      {children}
    </button>
  );

  const counts = (id: string) => products.filter((p) => p.category === id).length;

  return (
    <Layout>
      <PageHero
        crumb="Produtos"
        eyebrow="Catálogo"
        title={title}
        subtitle="Preço sempre atualizado: toque em “Consultar preço” e receba o valor no WhatsApp."
        image={loja}
      />

      <section className="container py-8 md:py-10">
        <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-8">
          {/* Filtros desktop */}
          <aside className="hidden lg:block">
            <div className="sticky top-[150px] space-y-6">
              <div>
                <h2 className="eyebrow text-concrete-600">Departamento</h2>
                <ul className="mt-3 space-y-1">
                  <li>
                    <button
                      onClick={() => setParam("categoria", "")}
                      className={`flex w-full justify-between rounded px-3 py-2 text-left text-[15px] font-semibold ${!cat ? "bg-navy text-white" : "text-navy hover:bg-white"}`}
                    >
                      Todos <span className="opacity-60">{products.length}</span>
                    </button>
                  </li>
                  {categories.map((c) => (
                    <li key={c.id}>
                      <button
                        onClick={() => setParam("categoria", c.id)}
                        className={`flex w-full justify-between rounded px-3 py-2 text-left text-[15px] font-semibold ${cat === c.id ? "bg-navy text-white" : "text-navy hover:bg-white"}`}
                      >
                        {c.name} <span className="opacity-60">{counts(c.id)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="eyebrow text-concrete-600">Marca</h2>
                <ul className="mt-3 space-y-1">
                  {brands.map((b) => (
                    <li key={b}>
                      <label className="flex cursor-pointer items-center gap-2.5 rounded px-3 py-2 text-[15px] text-navy hover:bg-white">
                        <input
                          type="checkbox"
                          checked={brand === b}
                          onChange={() => setParam("marca", brand === b ? "" : b)}
                          className="h-4 w-4 accent-navy"
                        />
                        {b}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={waLink("Olá! Vim pelo site da Rei do Lar e não achei um produto. Vocês têm:\n\n")}
                data-origem="filtro-nao-achou"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-md bg-navy p-4 text-white"
              >
                <p className="font-display text-lg font-bold uppercase leading-tight">Não achou?</p>
                <p className="mt-1 text-sm text-white/70">Temos mais itens na loja do que no site.</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                  <WhatsAppIcon className="h-4 w-4" /> Perguntar
                </span>
              </a>
            </div>
          </aside>

          <div>
            {/* Filtros mobile */}
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
              <Chip active={!cat} onClick={() => setParam("categoria", "")}>Todos</Chip>
              {categories.map((c) => (
                <Chip key={c.id} active={cat === c.id} onClick={() => setParam("categoria", c.id)}>
                  {c.short}
                </Chip>
              ))}
              {brands.map((b) => (
                <Chip key={b} active={brand === b} onClick={() => setParam("marca", brand === b ? "" : b)}>
                  {b}
                </Chip>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 lg:mt-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm text-concrete-600">
                  <strong className="text-navy">{list.length}</strong> {list.length === 1 ? "produto" : "produtos"}
                </p>
                {[q && { k: "busca", l: `“${q}”` }, brand && { k: "marca", l: brand }]
                  .filter(Boolean)
                  .map((f) => {
                    const ff = f as { k: string; l: string };
                    return (
                      <button
                        key={ff.k}
                        onClick={() => setParam(ff.k, "")}
                        className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-3 py-1 text-[13px] font-semibold text-navy"
                      >
                        {ff.l} <X className="h-3.5 w-3.5" />
                      </button>
                    );
                  })}
              </div>
              <label className="flex items-center gap-2 text-sm text-concrete-600">
                Ordenar
                <select
                  value={sort}
                  onChange={(e) => setParam("ordem", e.target.value === "destaque" ? "" : e.target.value)}
                  className="h-10 rounded border border-concrete-200 bg-white px-3 font-semibold text-navy focus:border-navy focus:outline-none"
                >
                  <option value="destaque">Destaques</option>
                  <option value="az">Nome (A–Z)</option>
                </select>
              </label>
            </div>

            {list.length > 0 ? (
              <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
                {list.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-md border border-dashed border-concrete-200 bg-white px-6 py-14 text-center">
                <SearchX className="mx-auto h-12 w-12 text-concrete-400" />
                <p className="mt-4 font-display text-2xl font-bold uppercase text-navy">Não está no site, mas pode estar na loja</p>
                <p className="mx-auto mt-2 max-w-md text-concrete-600">
                  Pergunte pelo WhatsApp{q ? ` por “${q}”` : ""} e a gente confirma a disponibilidade e o preço.
                </p>
                <a
                  href={waLink(`Olá! Vim pelo site da Rei do Lar. Vocês têm ${q ? `"${q}"` : "este produto"}?`)}
                  data-origem="busca-vazia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-zap mt-6 h-12 px-6"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Perguntar no WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
