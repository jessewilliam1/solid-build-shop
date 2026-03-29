import Layout from "@/components/Layout";
import { storeConfig } from "@/data/store";
import logo from "@/assets/logo-rei-do-lar-clean.png";

const About = () => (
  <Layout>
    <section className="bg-primary py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold text-primary-foreground md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Sobre a {storeConfig.name}
        </h1>
      </div>
    </section>
    <section className="py-14 bg-background">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="flex justify-center mb-8">
          <img src={logo} alt="Rei do Lar – Materiais de Construção em Manaus" className="h-40 w-auto" />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>Nossa História</h2>
        <p className="text-muted-foreground leading-relaxed">
          A {storeConfig.name} nasceu com o propósito de oferecer materiais de construção de alta qualidade
          com preços justos e atendimento especializado. Localizada no bairro Novo Aleixo em Manaus, nos consolidamos como referência
          no segmento, atendendo desde pequenas reformas até grandes obras na região.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Nossa missão é facilitar a vida de quem constrói, reformando ou construindo do zero.
          Trabalhamos com as melhores marcas do mercado como Tramontina e Astra, e oferecemos orientação técnica para
          que cada cliente faça a melhor escolha para sua obra.
        </p>
        <h2 className="mt-10 text-xl font-bold text-foreground mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>Nossos Valores</h2>
        <ul className="space-y-2 text-muted-foreground">
          <li>✓ Qualidade em cada produto</li>
          <li>✓ Compromisso com prazos</li>
          <li>✓ Preço justo e transparente</li>
          <li>✓ Atendimento humanizado</li>
          <li>✓ Responsabilidade e confiança</li>
        </ul>
      </div>
    </section>
  </Layout>
);

export default About;
