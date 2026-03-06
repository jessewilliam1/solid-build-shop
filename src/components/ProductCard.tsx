import { Link } from "react-router-dom";
import { ShoppingCart, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

const badgeColors: Record<string, string> = {
  "Oferta": "bg-red-500 text-white hover:bg-red-500",
  "Mais Vendido": "bg-accent text-accent-foreground hover:bg-accent",
  "Novo": "bg-green-600 text-white hover:bg-green-600",
  "Destaque": "bg-primary text-primary-foreground hover:bg-primary",
};

const ProductCard = ({ product }: ProductCardProps) => {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border bg-card shadow-sm transition-all hover:shadow-md">
      {/* Badge */}
      {product.badge && (
        <div className="absolute left-3 top-3 z-10">
          <Badge className={badgeColors[product.badge] || ""}>{product.badge}</Badge>
        </div>
      )}

      {/* Image */}
      <Link to={`/produto/${product.id}`} className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-muted-foreground">{product.brand}</p>
        <Link to={`/produto/${product.id}`}>
          <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-foreground hover:text-accent transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-xs text-muted-foreground">{product.unit}</p>

        <div className="mt-auto pt-3">
          {product.oldPrice && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground line-through">
                R$ {product.oldPrice.toFixed(2).replace(".", ",")}
              </span>
              {discount > 0 && (
                <span className="text-xs font-bold text-red-500">-{discount}%</span>
              )}
            </div>
          )}
          <p className="text-lg font-bold text-foreground">
            R$ {product.price.toFixed(2).replace(".", ",")}
          </p>
          {product.installment && (
            <p className="text-xs text-muted-foreground">{product.installment}</p>
          )}
        </div>

        <div className="mt-3 flex gap-2">
          <a href={product.buyLink} target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-xs" size="sm">
              <ShoppingCart className="mr-1 h-3.5 w-3.5" />
              Comprar
            </Button>
          </a>
          <Link to={`/produto/${product.id}`}>
            <Button variant="outline" size="sm" className="text-xs">
              <Eye className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
