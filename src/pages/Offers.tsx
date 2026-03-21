import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import bannerOffers from "@/assets/banner-offers.jpg";

const offerProducts = products.filter((p) => p.oldPrice && p.oldPrice > p.price);

const Offers = () => (
  <Layout>
    <section className="relative bg-primary py-10 overflow-hidden">
      <img src={bannerOffers} alt="Ofertas de material de construção em Manaus" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative z-10 container mx-auto px-4">
        <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>Ofertas</h1>
        <p className="mt-2 text-sm text-primary-foreground/70">Aproveite nossos melhores preços e economize na sua obra.</p>
      </div>
    </section>
    <section className="py-10 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {offerProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        {offerProducts.length === 0 && <p className="py-20 text-center text-muted-foreground">Em breve novas ofertas!</p>}
      </div>
    </section>
  </Layout>
);

export default Offers;
