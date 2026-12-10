import { ChevronDown } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/Icons";
import { faqItems } from "@/data/store";
import { waLink } from "@/lib/whatsapp";
import { useTitle } from "@/lib/useTitle";

const FAQ = () => {
  useTitle("Dúvidas frequentes");
  return (
    <Layout>
      <PageHero crumb="Dúvidas" eyebrow="Atendimento" title="Dúvidas frequentes" subtitle="Pedido, entrega, pagamento e produtos." />
      <section className="container max-w-3xl py-10 md:py-14">
        <div className="space-y-10">
          {faqItems.map((group) => (
            <div key={group.category}>
              <h2 className="font-display text-2xl font-extrabold uppercase text-navy">{group.category}</h2>
              <div className="mt-3 divide-y divide-concrete-200 rounded-md border border-concrete-200 bg-white">
                {group.questions.map((f) => (
                  <details key={f.q} className="group px-5 py-4">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-navy">
                      {f.q}
                      <ChevronDown className="h-5 w-5 shrink-0 text-concrete-400 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-[15px] leading-relaxed text-concrete-600">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-md bg-navy p-6 text-white sm:flex-row">
          <p className="font-display text-2xl font-bold uppercase">Ficou alguma dúvida?</p>
          <a href={waLink("Olá! Vim pelo site da Rei do Lar e tenho uma dúvida:")} data-origem="faq" target="_blank" rel="noopener noreferrer" className="btn-zap h-12 px-6">
            <WhatsAppIcon className="h-5 w-5" /> Perguntar no WhatsApp
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
