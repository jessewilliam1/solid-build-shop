import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { storeConfig } from "@/data/store";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="mb-4 text-lg font-bold" style={{ fontFamily: 'Montserrat, sans-serif' }}>{storeConfig.name}</h3>
            <p className="text-sm text-primary-foreground/70">{storeConfig.description}</p>
            <div className="mt-4 flex gap-3">
              <a href={storeConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary-foreground/10 p-2 hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={storeConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary-foreground/10 p-2 hover:bg-primary-foreground/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              {[
                { label: "Produtos", path: "/produtos" },
                { label: "Ofertas", path: "/ofertas" },
                { label: "Lançamentos", path: "/lancamentos" },
                { label: "Guia de Medidas", path: "/guia-medidas" },
                { label: "Sobre a Empresa", path: "/sobre" },
                { label: "Contato", path: "/contato" },
              ].map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="hover:text-primary-foreground transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Endereço & Contato */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Endereço</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>Av. João Câmara, Nº 642<br />Novo Aleixo<br />Manaus – AM<br />CEP 69098-165</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>{storeConfig.contact.whatsappDisplay}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>{storeConfig.contact.email}</span>
              </li>
            </ul>
            <div className="mt-4">
              <a
                href={`https://wa.me/${storeConfig.contact.whatsapp}?text=${encodeURIComponent(storeConfig.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-green-600 hover:bg-green-700 text-white text-sm">
                  WhatsApp {storeConfig.contact.whatsappDisplay}
                </Button>
              </a>
            </div>
          </div>

          {/* Políticas */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Políticas</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><span className="cursor-pointer hover:text-primary-foreground transition-colors">Política de Trocas</span></li>
              <li><span className="cursor-pointer hover:text-primary-foreground transition-colors">Política de Privacidade</span></li>
              <li><span className="cursor-pointer hover:text-primary-foreground transition-colors">Termos de Uso</span></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-10 border-t border-primary-foreground/10 pt-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div>
              <h4 className="text-sm font-bold">Receba nossas ofertas</h4>
              <p className="text-xs text-primary-foreground/60">Cadastre-se e fique por dentro das novidades.</p>
            </div>
            <div className="flex w-full max-w-sm gap-2">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="flex-1 rounded-md bg-primary-foreground/10 px-4 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/40 outline-none focus:ring-2 focus:ring-accent"
              />
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Cadastrar</Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} {storeConfig.name}. Todos os direitos reservados. | Material de construção em Manaus – AM
        </div>
      </div>
    </footer>
  );
};

export default Footer;
