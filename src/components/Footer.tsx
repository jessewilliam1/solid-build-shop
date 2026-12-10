import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import { storeConfig } from "@/data/store";
import { categories } from "@/data/categories";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";
import logo from "@/assets/logo.webp";
import pagamentos from "@/assets/pagamentos.png";

const Footer = () => (
  <footer className="bg-navy-900 text-white/75">
    <div className="hazard h-2" />
    <div className="container grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
      <div>
        <img src={logo} alt="Rei do Lar Materiais de Construção" className="h-24 w-auto" />
        <p className="mt-4 max-w-xs text-sm leading-relaxed">
          Material elétrico, hidráulico e ferramentas no Novo Aleixo. Orçamento rápido pelo WhatsApp e entrega em Manaus.
        </p>
        <a
          href={storeConfig.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-gold"
        >
          <Instagram className="h-4 w-4" /> {storeConfig.social.instagramHandle}
        </a>
      </div>

      <div>
        <h3 className="eyebrow text-gold">Departamentos</h3>
        <ul className="mt-4 space-y-2.5 text-sm">
          {categories.map((c) => (
            <li key={c.id}><Link to={`/produtos?categoria=${c.id}`} className="hover:text-white">{c.name}</Link></li>
          ))}
          <li><Link to="/produtos" className="hover:text-white">Todos os produtos</Link></li>
          <li><Link to="/calculadora" className="hover:text-white">Calculadora de obra</Link></li>
        </ul>
      </div>

      <div>
        <h3 className="eyebrow text-gold">Institucional</h3>
        <ul className="mt-4 space-y-2.5 text-sm">
          <li><Link to="/sobre" className="hover:text-white">Sobre a loja</Link></li>
          <li><Link to="/faq" className="hover:text-white">Dúvidas frequentes</Link></li>
          <li><Link to="/contato" className="hover:text-white">Contato</Link></li>
        </ul>
      </div>

      <div>
        <h3 className="eyebrow text-gold">Atendimento</h3>
        <ul className="mt-4 space-y-3 text-sm">
          <li>
            <a href={storeConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-white">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {storeConfig.contact.address}
            </a>
          </li>
          <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {storeConfig.contact.phone}</li>
          <li className="flex gap-2.5"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {storeConfig.contact.email}</li>
        </ul>
        <a href={waLink()} data-origem="rodape" target="_blank" rel="noopener noreferrer" className="btn-zap mt-5 h-11 px-5">
          <WhatsAppIcon className="h-5 w-5" /> Chamar no WhatsApp
        </a>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="container flex flex-col items-center justify-between gap-4 py-5 md:flex-row">
        <p className="text-xs text-white/55">
          © {new Date().getFullYear()} {storeConfig.fullName} · Manaus – AM
        </p>
        <div className="flex items-center gap-3">
          <span className="text-xs text-white/55">Aceitamos</span>
          <span className="rounded bg-white px-2 py-1">
            <img src={pagamentos} alt="Visa, Mastercard, Elo, Hipercard, American Express e PIX" className="h-6 w-auto" />
          </span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
