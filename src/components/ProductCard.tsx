import { Link } from "react-router-dom";
import { Check, Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { productPriceLink } from "@/lib/whatsapp";
import { useQuote } from "@/lib/quote";
import { WhatsAppIcon } from "./Icons";

const ProductCard = ({ product }: { product: Product }) => {
  const { add, has } = useQuote();
  const inList = has(product.id);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-md border border-concrete-200 bg-white transition-shadow hover:shadow-lift">
      {product.badge && (
        <span className="absolute left-0 top-3 z-10 bg-gold px-2.5 py-1 font-display text-[12px] font-bold uppercase tracking-wider text-navy">
          {product.badge}
        </span>
      )}

      <Link to={`/produto/${product.id}`} className="relative block aspect-square bg-white p-5">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </Link>

      <div className="flex flex-1 flex-col border-t border-concrete-100 p-3.5 sm:p-4">
        <p className="eyebrow text-[11px] text-royal">{product.brand}</p>
        <Link to={`/produto/${product.id}`} className="mt-1">
          <h3 className="line-clamp-2 min-h-[2.6em] font-sans text-[15px] font-semibold leading-snug text-navy hover:underline">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-[13px] text-concrete-600">{product.unit}</p>

        <div className="mt-auto pt-3">
          <a
            href={productPriceLink(product)}
            data-origem="card-produto"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-zap h-11 w-full text-[14px] sm:text-[15px]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" /> Consultar preço
          </a>
          <button
            onClick={() => add(product.id)}
            className={`mt-2 flex h-9 w-full items-center justify-center gap-1.5 rounded text-[13px] font-semibold transition-colors ${
              inList ? "bg-gold-100 text-navy" : "text-navy hover:bg-concrete-50"
            }`}
          >
            {inList ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {inList ? "Na lista · somar +1" : "Adicionar à lista"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
