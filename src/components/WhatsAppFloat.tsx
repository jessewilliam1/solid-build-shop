import { MessageCircle } from "lucide-react";
import { storeConfig } from "@/data/store";

const WhatsAppFloat = () => {
  const url = `https://wa.me/${storeConfig.contact.whatsapp}?text=${encodeURIComponent(storeConfig.whatsappMessage)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg transition-transform hover:scale-110 hover:bg-green-700"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
};

export default WhatsAppFloat;
