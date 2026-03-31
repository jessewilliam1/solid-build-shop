import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone, MapPin, ExternalLink, Star } from "lucide-react";
import { storeConfig } from "@/data/store";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-rei-do-lar-clean.png";
import paymentMethods from "@/assets/payment-methods.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <img src={logo} alt="Rei do Lar – Materiais de Construção" className="h-20 w-auto mb-4" />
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
              <li>
                <a
                  href={storeConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-primary-foreground transition-colors group"
                >
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    Av. João Câmara, Nº 642<br />Novo Aleixo<br />Manaus – AM<br />CEP 69098-165
                  </span>
                  <ExternalLink className="h-3 w-3 shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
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

        {/* Formas de Pagamento + Avaliação Google */}
        <div className="mt-10 border-t border-primary-foreground/10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
            {/* Pagamento */}
            <div className="text-center">
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Formas de Pagamento</h4>
              <img
                src={paymentMethods}
                alt="Aceitamos Visa, Mastercard, Elo, Hipercard, American Express e PIX"
                className="mx-auto h-16 w-auto sm:h-20"
                loading="lazy"
              />
              <p className="mt-2 text-xs text-primary-foreground/50">
                Aceitamos todos os cartões de crédito, PIX e dinheiro
              </p>
            </div>

            {/* Avaliação Google */}
            <a
              href="https://www.google.com/maps/place/Rei+do+Lar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group text-center"
            >
              <div className="flex items-center gap-2">
                <img src="https://www.google.com/favicon.ico" alt="Google" className="h-5 w-5" />
                <span className="text-sm font-semibold">Avaliação no Google</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-2 text-sm font-bold">5.0</span>
              </div>
              <p className="text-xs text-primary-foreground/60 group-hover:text-primary-foreground transition-colors">
                ⭐ Somos 5 estrelas no Google Meu Negócio!
              </p>
            </a>
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-8 border-t border-primary-foreground/10 pt-8">
          <h4 className="mb-4 text-center text-sm font-bold uppercase tracking-wider">Nossa Localização</h4>
          <div className="overflow-hidden rounded-lg">
            <iframe
              title="Localização Rei do Lar – Materiais de Construção em Manaus"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.0!2d-59.9553!3d-3.0346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwMDInMDQuNiJTIDU5wrA1NycxOS4xIlc!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-8 border-t border-primary-foreground/10 pt-8">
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
          © {new Date().getFullYear()} {storeConfig.name} – Materiais de Construção. Todos os direitos reservados. | Material de construção em Manaus – AM
        </div>
      </div>
    </footer>
  );
};

export default Footer;
