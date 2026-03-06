import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const launchProducts = products.filter((p) => p.launch);

const Launches = () => (
  <Layout>
    <section className="bg-primary py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>Lançamentos</h1>
        <p className="mt-2 text-sm text-primary-foreground/70">Confira as novidades que acabaram de chegar.</p>
      </div>
    </section>
    <section className="py-10 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {launchProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        {launchProducts.length === 0 && <p className="py-20 text-center text-muted-foreground">Em breve novos lançamentos!</p>}
      </div>
    </section>
  </Layout>
);

export default Launches;
