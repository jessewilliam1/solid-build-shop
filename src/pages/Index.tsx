import { Link } from "react-router-dom";
import { ArrowRight, Star, Calculator, MapPin, ChevronDown, ClipboardList, Send, Truck } from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Icon, WhatsAppIcon } from "@/components/Icons";
import { storeConfig, benefits, testimonials, faqItems } from "@/data/store";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { waLink } from "@/lib/whatsapp";
import { useTitle } from "@/lib/useTitle";
import materiais from "@/assets/materiais.webp";

const featured = products.filter((p) => p.featured).slice(0, 8);
const quickFaq = faqItems[0].questions.slice(0, 4);
const brands = [
  { name: "Tramontina", note: "Linha Aria de tomadas e interruptores" },
  { name: "Astra", note: "Sifões, ralos, caixas e assentos" },
  { name: "Stanley", note: "Ferramentas elétricas" },
];

const Index = () => {
  useTitle();

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-950">
        <img src={materiais} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/30" />
        <div className="relative container py-14 md:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow inline-flex items-center gap-2 text-gold">
              <MapPin className="h-4 w-4" /> Novo Aleixo · Manaus
            </p>
            <h1 className="mt-4 font-display text-[2.7rem] font-extrabold uppercase leading-[0.92] text-white sm:text-6xl lg:text-7xl">
              Faltou material?
              <span className="block text-gold">A obra não para.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
              Material elétrico, hidráulico e ferramentas Tramontina, Astra e Stanley. Consulte o preço de qualquer item no
              WhatsApp ou mande a lista inteira de uma vez.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink()} data-origem="hero" target="_blank" rel="noopener noreferrer" className="btn-zap h-14 px-7 text-base">
                <WhatsAppIcon className="h-5 w-5" /> Pedir orçamento no WhatsApp
              </a>
              <Link to="/produtos" className="btn-ghost-light h-14 px-7 text-base">
                Ver produtos <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="border-b border-concrete-200 bg-white">
        <div className="container grid grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className={`flex items-start gap-3 py-5 sm:items-center sm:py-6 ${i % 2 ? "pl-4 sm:pl-6" : "pr-4"} ${
                i > 0 ? "lg:border-l lg:border-concrete-200 lg:pl-6" : ""
              }`}
            >
              <Icon name={b.icon} className="h-7 w-7 shrink-0 text-brick sm:h-8 sm:w-8" strokeWidth={1.8} />
              <div>
                <p className="font-display text-[17px] font-bold uppercase leading-tight text-navy">{b.title}</p>
                <p className="mt-0.5 hidden text-[13px] text-concrete-600 sm:block">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DEPARTAMENTOS */}
      <section className="container py-14 md:py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-brick">Departamentos</p>
            <h2 className="section-title mt-2">Compre por setor</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const items = products.filter((p) => p.category === c.id);
            return (
              <Link
                key={c.id}
                to={`/produtos?categoria=${c.id}`}
                className="group relative flex min-h-[210px] flex-col overflow-hidden rounded-md border border-concrete-200 bg-white p-5 transition-shadow hover:shadow-lift"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded bg-navy text-gold">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <img
                    src={items[0]?.images[0]}
                    alt=""
                    loading="lazy"
                    className="-mr-1 -mt-1 h-20 w-20 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold uppercase leading-none text-navy">{c.name}</h3>
                <p className="mt-1 text-sm text-concrete-600">{items.length} {items.length === 1 ? "produto" : "produtos"}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-royal group-hover:gap-2 transition-all">
                  Ver produtos <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
          <a
            href={waLink("Olá! Vim pelo site da Rei do Lar. Vocês têm este material?\n\n")}
            data-origem="card-outros-materiais"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex min-h-[190px] flex-col overflow-hidden rounded-md bg-navy p-5 text-white grid-paper"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded bg-zap text-white">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-2xl font-extrabold uppercase leading-none">Não achou o que precisa?</h3>
            <p className="mt-2 text-sm text-white/70">O site mostra só parte do estoque. Pergunte que a gente confirma na hora.</p>
            <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-gold">
              Perguntar no WhatsApp <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </section>

      {/* MAIS PROCURADOS */}
      <section className="bg-white py-14 md:py-16">
        <div className="container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-brick">Destaques da loja</p>
              <h2 className="section-title mt-2">Mais procurados</h2>
            </div>
            <Link to="/produtos" className="hidden items-center gap-1 font-semibold text-royal hover:underline sm:inline-flex">
              Ver todos os produtos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Link to="/produtos" className="btn-outline mt-6 h-12 w-full sm:hidden">
            Ver todos os produtos <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* COMO COMPRAR / LISTA */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 grid-paper" />
        <div className="relative container grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow text-gold">Obra grande ou reforma pequena</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] md:text-5xl">
              Tem uma lista de material?
              <span className="block text-gold">Manda a foto.</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg text-white/75">
              Pode ser a lista do pedreiro, do eletricista ou um papel rabiscado. A gente orça tudo de uma vez e combina a entrega.
            </p>
            <a
              href={waLink("Olá! Vim pelo site da Rei do Lar. Vou mandar minha lista de material para orçamento:")}
              data-origem="bloco-lista"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-zap mt-8 h-14 px-7 text-base"
            >
              <WhatsAppIcon className="h-5 w-5" /> Enviar minha lista
            </a>
          </div>
          <ol className="grid gap-3">
            {[
              { icon: ClipboardList, t: "Monte a lista", d: "Adicione os produtos aqui no site ou use a lista que você já tem." },
              { icon: Send, t: "Envie no WhatsApp", d: "A mensagem já vai pronta com itens e quantidades." },
              { icon: Truck, t: "Receba o orçamento", d: "Valor atualizado, forma de pagamento e entrega combinados na conversa." },
            ].map((s, i) => (
              <li key={s.t} className="flex items-start gap-4 rounded-md border border-white/10 bg-white/[0.04] p-5">
                <span className="font-display text-4xl font-extrabold leading-none text-gold">0{i + 1}</span>
                <div>
                  <p className="flex items-center gap-2 font-display text-xl font-bold uppercase">
                    <s.icon className="h-5 w-5 text-gold" /> {s.t}
                  </p>
                  <p className="mt-1 text-sm text-white/70">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* MARCAS + CALCULADORA */}
      <section className="container grid gap-4 py-14 md:py-16 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-md border border-concrete-200 bg-white p-6 md:p-8">
          <p className="eyebrow text-brick">Marcas que trabalhamos</p>
          <h2 className="section-title mt-2 text-3xl md:text-4xl">Quem instala conhece</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {brands.map((b) => (
              <Link
                key={b.name}
                to={`/produtos?marca=${b.name}`}
                className="group rounded border border-concrete-200 p-4 transition-colors hover:border-navy"
              >
                <p className="font-display text-2xl font-extrabold uppercase tracking-wide text-navy">{b.name}</p>
                <p className="mt-1 text-[13px] leading-snug text-concrete-600">{b.note}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-royal">
                  Ver itens <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
        <Link to="/calculadora" className="group relative overflow-hidden rounded-md bg-gold p-6 text-navy md:p-8">
          <Calculator className="absolute -right-6 -top-6 h-40 w-40 text-navy/10" strokeWidth={1.4} />
          <p className="eyebrow">Ferramenta grátis</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase leading-[0.95] md:text-4xl">
            Quanto material eu preciso?
          </h2>
          <p className="mt-3 max-w-sm text-[15px] text-navy/80">
            Calcule cimento, reboco, tinta, piso e concreto pela medida da sua obra.
          </p>
          <span className="btn-navy mt-6 h-12 px-6">
            Abrir calculadora <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </section>

      {/* DEPOIMENTOS */}
      <section className="bg-white py-14 md:py-16">
        <div className="container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-brick">Avaliações no Google</p>
              <h2 className="section-title mt-2">Quem compra, volta</h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-navy">Avaliações reais de clientes</span>
            </div>
          </div>
          <div className="no-scrollbar -mx-4 mt-8 flex snap-x gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
            {testimonials.map((t) => (
              <figure key={t.id} className="flex min-w-[78%] snap-start flex-col rounded-md border border-concrete-200 bg-concrete-50 p-5 sm:min-w-[45%] lg:min-w-0">
                <div className="flex text-gold">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-concrete-800">“{t.text}”</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-gold">
                    {t.name[0]}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-navy">{t.name}</span>
                    <span className="block text-xs text-concrete-600">{t.city}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* LOJA + FAQ */}
      <section className="container grid gap-8 py-14 md:py-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-brick">Loja física</p>
          <h2 className="section-title mt-2">Passa aqui no Novo Aleixo</h2>
          <p className="mt-3 text-concrete-600">{storeConfig.contact.address}</p>
          <div className="mt-5 overflow-hidden rounded-md border border-concrete-200 bg-concrete-100">
            <iframe
              title="Mapa da loja Rei do Lar"
              src={storeConfig.mapsEmbed}
              className="h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a href={storeConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-3 h-11 px-5">
            <MapPin className="h-4 w-4" /> Abrir rota no Google Maps
          </a>
        </div>
        <div>
          <p className="eyebrow text-brick">Dúvidas rápidas</p>
          <h2 className="section-title mt-2">Antes de pedir</h2>
          <div className="mt-6 divide-y divide-concrete-200 rounded-md border border-concrete-200 bg-white">
            {quickFaq.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-navy">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-concrete-400 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-concrete-600">{f.a}</p>
              </details>
            ))}
          </div>
          <Link to="/faq" className="mt-4 inline-flex items-center gap-1 font-semibold text-royal hover:underline">
            Ver todas as dúvidas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
