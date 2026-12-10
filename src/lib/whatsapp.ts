import { storeConfig } from "@/data/store";
import type { Product } from "@/data/products";

export const waLink = (message: string = storeConfig.whatsappMessage) =>
  `https://wa.me/${storeConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;

export const productPriceLink = (product: Product, qty = 1) =>
  waLink(
    `Olá! Vim pelo site da Rei do Lar e quero saber o preço de:\n\n• ${qty}x ${product.name} (${product.unit})\n\nTem disponível?`,
  );

export const quoteLink = (items: { product: Product; qty: number }[], extra = "") => {
  const lines = items.map(({ product, qty }) => `• ${qty}x ${product.name}`);
  let msg = "Olá! Vim pelo site da Rei do Lar e quero um orçamento destes itens:\n\n" + lines.join("\n");
  if (extra.trim()) msg += `\n\nTambém preciso de:\n${extra.trim()}`;
  msg += "\n\nPode me passar os valores?";
  return waLink(msg);
};
