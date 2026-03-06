import { Link } from "react-router-dom";
import { ShieldCheck, Truck, BadgeDollarSign, Headset, ArrowRight, Box, BrickWall, Mountain, Wrench, Zap, Droplets, Paintbrush, Gem } from "lucide-react";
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
  Box: <Box className="h-8 w-8" />,
  BrickWall: <BrickWall className="h-8 w-8" />,
  Mountain: <Mountain className="h-8 w-8" />,
  Wrench: <Wrench className="h-8 w-8" />,
  Zap: <Zap className="h-8 w-8" />,
  Droplets: <Droplets className="h-8 w-8" />,
  Paintbrush: <Paintbrush className="h-8 w-8" />,
  Gem: <Gem className="h-8 w-8" />,
  ShieldCheck: <ShieldCheck className="h-8 w-8" />,
  Truck: <Truck className="h-8 w-8" />,
  BadgeDollarSign: <BadgeDollarSign className="h-8 w-8" />,
  Headset: <Headset className="h-8 w-8" />,
};

const featuredProducts = products.filter((p) => p.featured).slice(0, 8);
const launchProducts = products.filter((p) => p.launch).slice(0, 6);
const quickFaq = faqItems[0]?.questions.slice(0, 4) || [];

const Index = () => {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative bg-primary py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-black leading-tight text-primary-foreground md:text-5xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {storeConfig.slogan}
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80">
              {storeConfig.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/produtos">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                  Ver Produtos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/ofertas">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Ofertas
                </Button>
              </Link>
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
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/produtos?categoria=${cat.slug}`}
                className="group flex flex-col items-center gap-2 rounded-lg border bg-card p-4 text-center shadow-sm transition-all hover:shadow-md hover:border-accent"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  {iconMap[cat.icon]}
                </div>
                <span className="text-xs font-medium text-foreground">{cat.name}</span>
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

      {/* Mais Vendidos */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Montserrat, sans-serif' }}>Mais Vendidos</h2>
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
        title="Tudo para sua reforma em um só lugar"
        subtitle="Aproveite condições especiais em materiais para toda a obra."
        buttonText="Explorar Produtos"
        buttonLink="/produtos"
        variant="primary"
      />

      {/* Lançamentos */}
      {launchProducts.length > 0 && (
        <section className="py-14 bg-background">
          <div className="container mx-auto px-4">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Montserrat, sans-serif' }}>Lançamentos</h2>
              <Link to="/lancamentos" className="text-sm font-medium text-accent hover:underline">Ver todos →</Link>
            </div>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {launchProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trust Block */}
      <section className="bg-muted py-14">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Por que escolher {storeConfig.name}?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Trabalhamos com materiais de qualidade para garantir segurança e durabilidade em sua obra.
            Nossa equipe é especializada e oferece o melhor atendimento para que você faça a escolha certa.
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

      {/* Quick Guide */}
      <section className="bg-muted py-14">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Quanto material eu preciso?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Use nosso guia rápido para calcular a quantidade ideal de cimento, argamassa e tinta para sua obra.
          </p>
          <Link to="/guia-medidas">
            <Button className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">Ver Guia Completo</Button>
          </Link>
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
        title="Encontre tudo para sua obra"
        subtitle="Navegue por nosso catálogo completo de materiais de construção."
        buttonText="Ver Todos os Produtos"
        buttonLink="/produtos"
      />
    </Layout>
  );
};

export default Index;
