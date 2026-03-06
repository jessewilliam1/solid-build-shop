import { useParams, Link } from "react-router-dom";
import { ShoppingCart, MessageCircle, ArrowLeft } from "lucide-react";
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
  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
  const whatsappUrl = `https://wa.me/${storeConfig.contact.whatsapp}?text=${encodeURIComponent(`Olá! Gostaria de saber mais sobre: ${product.name}`)}`;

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
              <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <div key={i} className="h-20 w-20 overflow-hidden rounded-md border bg-muted">
                    <img src={img} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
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
              {product.oldPrice && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground line-through">R$ {product.oldPrice.toFixed(2).replace(".", ",")}</span>
                  {discount > 0 && <span className="text-sm font-bold text-red-500">-{discount}%</span>}
                </div>
              )}
              <p className="text-3xl font-bold text-foreground">R$ {product.price.toFixed(2).replace(".", ",")}</p>
              {product.installment && <p className="mt-1 text-sm text-muted-foreground">{product.installment}</p>}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={product.buyLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                  <ShoppingCart className="mr-2 h-5 w-5" /> Comprar Agora
                </Button>
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50">
                  <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp
                </Button>
              </a>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">{product.shortDescription}</p>

            <div className="mt-8">
              <Accordion type="single" collapsible defaultValue="desc">
                <AccordionItem value="desc">
                  <AccordionTrigger className="text-sm font-semibold">Descrição Completa</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{product.fullDescription}</AccordionContent>
                </AccordionItem>
                {product.specs && (
                  <AccordionItem value="specs">
                    <AccordionTrigger className="text-sm font-semibold">Especificações</AccordionTrigger>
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
                  <AccordionTrigger className="text-sm font-semibold">Entrega</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    Entregamos em toda a região. Prazo de 1 a 5 dias úteis conforme disponibilidade. Para grandes volumes, consulte condições especiais via WhatsApp.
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
        <a href={product.buyLink} target="_blank" rel="noopener noreferrer">
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            <ShoppingCart className="mr-2 h-4 w-4" /> Comprar — R$ {product.price.toFixed(2).replace(".", ",")}
          </Button>
        </a>
      </div>
    </Layout>
  );
};

export default ProductDetail;
