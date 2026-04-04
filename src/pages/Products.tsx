import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import bannerProducts from "@/assets/banner-products.jpg";

const brands = [...new Set(products.map((p) => p.brand))];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState("featured");
  const categoryFilter = searchParams.get("categoria") || "all";
  const [brandFilter, setBrandFilter] = useState("all");

  const filtered = useMemo(() => {
    let result = [...products];
    if (categoryFilter !== "all") result = result.filter((p) => p.category === categoryFilter);
    if (brandFilter !== "all") result = result.filter((p) => p.brand === brandFilter);
    switch (sortBy) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "featured": result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
    }
    return result;
  }, [categoryFilter, brandFilter, sortBy]);

  return (
    <Layout>
      <section className="relative bg-primary py-10 overflow-hidden">
        <img src={bannerProducts} alt="Material de construção em Manaus - catálogo de produtos" className="absolute inset-0 w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Material de Construção em Manaus
          </h1>
          <p className="mt-2 text-sm text-primary-foreground/70">Material elétrico e hidráulico das melhores marcas. Peça pelo WhatsApp.</p>
        </div>
      </section>

      <section className="py-8 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Select value={categoryFilter} onValueChange={(v) => { setSearchParams(v === "all" ? {} : { categoria: v }); }}>
              <SelectTrigger className="w-full sm:w-48"><SelectValue placeholder="Categoria" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as categorias</SelectItem>
                {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>

            <Select value={brandFilter} onValueChange={setBrandFilter}>
              <SelectTrigger className="w-full sm:w-48"><SelectValue placeholder="Marca" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as marcas</SelectItem>
                {brands.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48"><SelectValue placeholder="Ordenar" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Destaques</SelectItem>
                <SelectItem value="price-asc">Menor preço</SelectItem>
                <SelectItem value="price-desc">Maior preço</SelectItem>
              </SelectContent>
            </Select>

            {(categoryFilter !== "all" || brandFilter !== "all") && (
              <Button variant="ghost" size="sm" onClick={() => { setSearchParams({}); setBrandFilter("all"); }}>
                Limpar filtros
              </Button>
            )}
          </div>

          <p className="mb-4 text-sm text-muted-foreground">{filtered.length} produto(s) encontrado(s)</p>

          <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="py-20 text-center text-muted-foreground">Nenhum produto encontrado com os filtros selecionados.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Products;
