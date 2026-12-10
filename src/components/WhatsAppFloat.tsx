import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const WhatsAppFloat = ({ hideOnMobile = false }: { hideOnMobile?: boolean }) => (
  <a
    href={waLink()}
    data-origem="botao-flutuante"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar no WhatsApp"
    className={`group fixed bottom-5 right-5 z-30 items-center gap-2 rounded-full bg-zap p-3.5 text-white shadow-lift transition-all hover:bg-zap-600 md:pr-5 ${
      hideOnMobile ? "hidden lg:flex" : "flex"
    }`}
  >
    <WhatsAppIcon className="h-7 w-7" />
    <span className="hidden font-display text-base font-bold uppercase tracking-wide md:inline">Orçamento</span>
  </a>
);

export default WhatsAppFloat;
