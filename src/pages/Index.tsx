import { Link } from "react-router-dom";
import { ShieldCheck, Truck, BadgeDollarSign, Headset, ArrowRight, Zap, Droplets, Hammer, Wrench, Package } from "lucide-react";
import bannerHero from "@/assets/banner-ferramentas.png";
import bannerCampaign from "@/assets/banner-cta-campaign.jpg";
import bannerFinal from "@/assets/banner-cta-final.jpg";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTASection from "@/components/CTASection";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { storeConfig, benefits, testimonials, faqItems } from "@/data/store";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap className="h-8 w-8" />,
  Droplets: <Droplets className="h-8 w-8" />,
  Hammer: <Hammer className="h-8 w-8" />,
  Wrench: <Wrench className="h-8 w-8" />,
  Package: <Package className="h-8 w-8" />,
  ShieldCheck: <ShieldCheck className="h-8 w-8" />,
  Truck: <Truck className="h-8 w-8" />,
  BadgeDollarSign: <BadgeDollarSign className="h-8 w-8" />,
  Headset: <Headset className="h-8 w-8" />,
};

const featuredProducts = products.filter((p) => p.featured).slice(0, 8);
const quickFaq = faqItems[0]?.questions.slice(0, 4) || [];

const Index = () => {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative bg-primary py-20 md:py-28 overflow-hidden">
        <img src={bannerHero} alt="Loja de material de construção em Manaus" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-black leading-tight text-primary-foreground md:text-5xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Material de Construção em Manaus com Qualidade e Confiança
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Material elétrico e hidráulico das melhores marcas. Tramontina, Astra e mais. Atendimento rápido pelo WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/produtos">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                  Ver Produtos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a
                href={`https://wa.me/${storeConfig.contact.whatsapp}?text=${encodeURIComponent(storeConfig.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-green-600 text-white hover:bg-green-700">
                  Fale no WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mini Categories */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Categorias
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 max-w-3xl mx-auto">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/produtos?categoria=${cat.slug}`}
                className="group flex flex-col items-center gap-2 rounded-lg border bg-card p-6 text-center shadow-sm transition-all hover:shadow-md hover:border-accent"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  {iconMap[cat.icon]}
                </div>
                <span className="text-sm font-medium text-foreground">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start gap-4 rounded-lg bg-card p-5 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  {iconMap[b.icon]}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">{b.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destaques */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Montserrat, sans-serif' }}>Nossos Produtos</h2>
            <Link to="/produtos" className="text-sm font-medium text-accent hover:underline">Ver todos →</Link>
          </div>
          <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Banner */}
      <CTASection
        title="Material elétrico e hidráulico em Manaus"
        subtitle="Tramontina, Astra e mais. Peça pelo WhatsApp e receba rápido."
        buttonText="Ver Todos os Produtos"
        buttonLink="/produtos"
        variant="primary"
        backgroundImage={bannerCampaign}
      />

      {/* Trust Block */}
      <section className="bg-muted py-14">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Por que escolher {storeConfig.name}?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Trabalhamos com materiais de qualidade das melhores marcas para garantir segurança e durabilidade em sua obra em Manaus.
            Nossa loja no Novo Aleixo oferece atendimento especializado e pedidos rápidos pelo WhatsApp.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            O que nossos clientes dizem
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick FAQ */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Dúvidas Frequentes
          </h2>
          <Accordion type="single" collapsible>
            {quickFaq.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-sm text-foreground">{item.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-6 text-center">
            <Link to="/faq" className="text-sm font-medium text-accent hover:underline">Ver todas as perguntas →</Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        title="Encontre tudo para sua obra em Manaus"
        subtitle="Material de construção de qualidade no Novo Aleixo. Peça pelo WhatsApp!"
        buttonText="Ver Todos os Produtos"
        buttonLink="/produtos"
        backgroundImage={bannerFinal}
      />
    </Layout>
  );
};

export default Index;
