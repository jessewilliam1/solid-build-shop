import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/whatsapp";
import { useTitle } from "@/lib/useTitle";

const NotFound = () => {
  useTitle("Página não encontrada");
  return (
    <Layout>
      <section className="container py-20 text-center">
        <p className="font-display text-8xl font-extrabold text-gold">404</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold uppercase text-navy">Essa página saiu da obra</h1>
        <p className="mx-auto mt-3 max-w-md text-concrete-600">O endereço pode ter mudado. Volte para o catálogo ou fale com a gente.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/produtos" className="btn-navy h-12 px-6">Ver produtos</Link>
          <a href={waLink()} data-origem="404" target="_blank" rel="noopener noreferrer" className="btn-zap h-12 px-6">
            <WhatsAppIcon className="h-5 w-5" /> Falar no WhatsApp
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
