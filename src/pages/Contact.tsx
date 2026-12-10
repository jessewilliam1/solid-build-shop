import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/Icons";
import { storeConfig } from "@/data/store";
import { waLink } from "@/lib/whatsapp";
import { useTitle } from "@/lib/useTitle";

const Contact = () => {
  useTitle("Contato");
  const [form, setForm] = useState({ nome: "", bairro: "", mensagem: "" });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const msg =
      `Olá! Vim pelo site da Rei do Lar.\n\nNome: ${form.nome}` +
      (form.bairro ? `\nBairro: ${form.bairro}` : "") +
      `\n\n${form.mensagem}`;
    window.open(waLink(msg), "_blank", "noopener");
    window.fbq?.("track", "Contact", { content_name: "formulario-contato" });
    window.gtag?.("event", "clique_whatsapp", { origem: "formulario-contato", pagina: location.pathname });
  };

  const input =
    "mt-1.5 w-full rounded border-2 border-concrete-200 bg-white px-3 py-3 text-navy placeholder:text-concrete-400 focus:border-navy focus:outline-none";

  return (
    <Layout>
      <PageHero crumb="Contato" eyebrow="Fale com a loja" title="Contato" subtitle="A forma mais rápida de falar com a gente é pelo WhatsApp." />

      <section className="container grid gap-8 py-10 md:py-14 lg:grid-cols-[1.1fr_1fr]">
        <form onSubmit={submit} className="rounded-md border border-concrete-200 bg-white p-6 md:p-8">
          <h2 className="font-display text-2xl font-extrabold uppercase text-navy">Mande sua mensagem</h2>
          <p className="mt-1 text-sm text-concrete-600">Ao enviar, o WhatsApp abre com a mensagem pronta.</p>
          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-navy">Seu nome</span>
              <input required value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} className={input} />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-navy">Bairro da obra <span className="font-normal text-concrete-400">(opcional)</span></span>
              <input value={form.bairro} onChange={(e) => setForm({ ...form, bairro: e.target.value })} className={input} placeholder="Ex.: Cidade Nova" />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-navy">O que você precisa?</span>
              <textarea
                required
                rows={5}
                value={form.mensagem}
                onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                className={input}
                placeholder="Liste os materiais ou descreva o serviço…"
              />
            </label>
          </div>
          <button type="submit" className="btn-zap mt-6 w-full py-3.5 text-base">
            <WhatsAppIcon className="h-5 w-5" /> Enviar pelo WhatsApp
          </button>
        </form>

        <div className="space-y-4">
          {[
            { icon: WhatsAppIcon, t: "WhatsApp", d: storeConfig.contact.whatsappDisplay, href: waLink(), origem: "contato-card" },
            { icon: Phone, t: "Telefone", d: storeConfig.contact.phone, href: `tel:+${storeConfig.contact.whatsapp}` },
            { icon: Mail, t: "E-mail", d: storeConfig.contact.email, href: `mailto:${storeConfig.contact.email}` },
            { icon: Instagram, t: "Instagram", d: storeConfig.social.instagramHandle, href: storeConfig.social.instagram },
            { icon: MapPin, t: "Endereço", d: storeConfig.contact.address, href: storeConfig.mapsUrl },
          ].map((c) => (
            <a
              key={c.t}
              href={c.href}
              data-origem={c.origem}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-md border border-concrete-200 bg-white p-4 transition-colors hover:border-navy"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-navy text-gold">
                <c.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm text-concrete-600">{c.t}</span>
                <span className="block font-semibold text-navy">{c.d}</span>
              </span>
            </a>
          ))}
          <div className="overflow-hidden rounded-md border border-concrete-200">
            <iframe title="Mapa da loja Rei do Lar" src={storeConfig.mapsEmbed} className="h-60 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
