
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  onRequestQuote: (productId: string, productName: string) => void;
}

const categoryLabels: Record<Product["category"], string> = {
  porridge: "Porridge",
  cereal: "Cereals",
  flour: "Flour & Meal",
  protein: "Plant Protein",
  soya: "Soya Products",
};

const ProductCard = ({
  product,
  onRequestQuote,
}: ProductCardProps) => {
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        to={`/products/${product.id}`}
        aria-label={`View ${product.name}`}
        className="block"
      >
        <div className="relative flex h-48 items-center justify-center overflow-hidden bg-muted/40 p-5 sm:h-52">
          <span className="absolute left-4 top-4 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {categoryLabels[product.category] || product.category}
          </span>

          {product.featured && (
            <span className="absolute right-4 top-4 border border-border bg-background/90 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-foreground">
              Featured
            </span>
          )}

          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />

          <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-foreground opacity-0 transition-all duration-300 group-hover:opacity-100">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {product.badges && product.badges.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {product.badges.map((badge) => (
              <span
                key={badge}
                className={cn(
                  "inline-flex items-center border px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em]",
                  badge === "Halaal"
                    ? "border-green-200 bg-green-50 text-green-800"
                    : badge === "Non-GMO"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : badge === "Not for Resale"
                        ? "border-amber-200 bg-amber-50 text-amber-800"
                        : "border-border bg-muted text-muted-foreground"
                )}
              >
                {badge}
              </span>
            ))}
          </div>
        )}

        <Link to={`/products/${product.id}`} className="group/title">
          <h2 className="font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover/title:text-mint-dark">
            {product.shortName}
          </h2>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted-foreground">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4">
          <div className="border-t border-border py-3">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Available packaging
            </span>

            <span className="mt-1 block text-xs font-medium text-foreground">
              {product.pricing.map((option) => option.size).join(" · ")}
            </span>
          </div>

          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-mint-dark">
              Bulk supply
            </span>

            {product.weight && (
              <span className="text-[10px] text-muted-foreground">
                Standard pack: {product.weight}
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="min-w-0 flex-1 rounded-none px-2 text-[10px] font-semibold uppercase tracking-wider"
            >
              <Link to={`/products/${product.id}`}>
                View Product
              </Link>
            </Button>

            <Button
              variant="mint"
              size="sm"
              className="min-w-0 flex-1 rounded-none px-2 text-[10px] font-semibold uppercase tracking-wider"
              onClick={() =>
                onRequestQuote(product.id, product.shortName)
              }
            >
              Quote
              <ArrowUpRight className="ml-1 h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
