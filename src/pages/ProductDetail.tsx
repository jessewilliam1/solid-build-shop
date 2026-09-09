import { useParams, Link } from "react-router-dom";
import { MessageCircle, ArrowLeft } from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { products } from "@/data/products";
import { storeConfig } from "@/data/store";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-lg text-muted-foreground">Produto não encontrado.</p>
          <Link to="/produtos"><Button className="mt-4">Voltar aos produtos</Button></Link>
        </div>
      </Layout>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const whatsappUrl = `https://wa.me/${storeConfig.contact.whatsapp}?text=${encodeURIComponent(`Olá, vim pelo site e tenho interesse neste produto: ${product.name}`)}`;
  const categoryAlt: Record<string, string> = {
    eletrica: "elétrico",
    hidraulica: "hidráulico",
    ferramentas: "para construção",
    acessorios: "de construção",
    utilidades: "para casa",
  };
  const altText = `${product.name} material ${categoryAlt[product.category] || "de construção"} em Manaus`;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        <Link to="/produtos" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Voltar
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg border bg-muted">
              <img src={product.images[0]} alt={altText} className="h-full w-full object-cover" />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.slice(0, 5).map((img, i) => (
                  <div key={i} className="h-20 w-20 overflow-hidden rounded-md border bg-muted">
                    <img src={img} alt={`${product.name} imagem ${i + 1} material de construção em Manaus`} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {product.badge && (
              <Badge className="mb-3 bg-accent text-accent-foreground">{product.badge}</Badge>
            )}
            <p className="text-sm text-muted-foreground">{product.brand}</p>
            <h1 className="mt-1 text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">{product.unit}</p>

            <div className="mt-6">
              <p className="text-3xl font-bold text-foreground">R$ {product.price.toFixed(2).replace(".", ",")}</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button size="lg" className="w-full bg-green-600 text-white hover:bg-green-700 font-semibold">
                  <MessageCircle className="mr-2 h-5 w-5" /> Pedir no WhatsApp
                </Button>
              </a>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">{product.shortDescription}</p>

            {/* Application & Benefits */}
            {product.application && product.application.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-foreground">Aplicação:</h3>
                <ul className="mt-1 list-disc list-inside text-sm text-muted-foreground">
                  {product.application.map((a) => <li key={a}>{a}</li>)}
                </ul>
              </div>
            )}
            {product.benefits && product.benefits.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-foreground">Benefícios:</h3>
                <ul className="mt-1 list-disc list-inside text-sm text-muted-foreground">
                  {product.benefits.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            )}

            <div className="mt-8">
              <Accordion type="single" collapsible defaultValue="desc">
                <AccordionItem value="desc">
                  <AccordionTrigger className="text-sm font-semibold">Descrição Completa</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{product.fullDescription}</AccordionContent>
                </AccordionItem>
                {product.specs && (
                  <AccordionItem value="specs">
                    <AccordionTrigger className="text-sm font-semibold">Especificações Técnicas</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2">
                        {product.specs.map((s) => (
                          <div key={s.label} className="flex justify-between text-sm border-b border-border pb-2">
                            <span className="text-muted-foreground">{s.label}</span>
                            <span className="font-medium text-foreground">{s.value}</span>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                )}
                <AccordionItem value="delivery">
                  <AccordionTrigger className="text-sm font-semibold">Entrega em Manaus</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    Entregamos em toda Manaus e região. Prazo de 1 a 5 dias úteis conforme disponibilidade. Para grandes volumes, consulte condições especiais via WhatsApp.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 text-xl font-bold text-foreground" style={{ fontFamily: 'Montserrat, sans-serif' }}>Produtos Relacionados</h2>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>

      {/* Mobile fixed CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-card p-3 lg:hidden">
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <Button className="w-full bg-green-600 text-white hover:bg-green-700 font-semibold">
            <MessageCircle className="mr-2 h-4 w-4" /> Pedir no WhatsApp — R$ {product.price.toFixed(2).replace(".", ",")}
          </Button>
        </a>
      </div>
    </Layout>
  );
};

export default ProductDetail;
