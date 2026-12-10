import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/Icons";
import { storeConfig } from "@/data/store";
import { waLink } from "@/lib/whatsapp";
import { useTitle } from "@/lib/useTitle";
import materiais from "@/assets/materiais.webp";
import logo from "@/assets/logo.webp";

const values = [
  "Produto de marca, com garantia do fabricante",
  "Preço justo e passado na hora, sem enrolação",
  "Orientação pra comprar o material certo",
  "Compromisso com o prazo combinado",
];

const About = () => {
  useTitle("Sobre a loja");
  return (
    <Layout>
      <PageHero crumb="Sobre a loja" eyebrow="Novo Aleixo · Manaus" title={`Sobre a ${storeConfig.name}`} image={materiais} />

      <section className="container grid gap-10 py-12 md:py-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="section-title">Material de construção com atendimento de bairro</h2>
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-concrete-800">
            <p>
              A {storeConfig.name} nasceu para oferecer material de construção de qualidade, com preço justo e atendimento de
              quem entende do assunto. Ficamos no Novo Aleixo, em Manaus, e atendemos desde a troca de uma tomada até a obra
              inteira.
            </p>
            <p>
              Trabalhamos com marcas como Tramontina, Astra e Stanley e ajudamos cada cliente a escolher o material certo para o
              serviço. Quer comprar sem sair de casa? Mande sua lista no WhatsApp que a gente orça e entrega.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {values.map((v) => (
              <li key={v} className="flex gap-3 rounded-md border border-concrete-200 bg-white p-4 font-semibold text-navy">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-zap" /> {v}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waLink()} data-origem="sobre" target="_blank" rel="noopener noreferrer" className="btn-zap h-12 px-6">
              <WhatsAppIcon className="h-5 w-5" /> Falar com a loja
            </a>
            <Link to="/produtos" className="btn-outline h-12 px-6">
              Ver produtos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <aside className="self-start rounded-md bg-navy p-8 text-center text-white grid-paper">
          <img src={logo} alt="Rei do Lar Materiais de Construção" className="mx-auto h-32 w-auto" />
          <div className="hazard-thin mx-auto my-6 h-1.5 w-24" />
          <p className="flex items-start justify-center gap-2 text-white/80">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" /> {storeConfig.contact.address}
          </p>
          <p className="mt-3 font-display text-2xl font-bold">{storeConfig.contact.whatsappDisplay}</p>
          <a href={storeConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold mt-5 h-11 px-5">
            Como chegar
          </a>
        </aside>
      </section>
    </Layout>
  );
};

export default About;
