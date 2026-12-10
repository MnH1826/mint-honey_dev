
import { useState, useMemo, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import ProductCard from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { products, type Product } from "@/lib/products";

const categoryLabels: Record<Product["category"], string> = {
  porridge: "Porridge",
  cereal: "Cereals",
  flour: "Flour & Meal",
  protein: "Plant Protein",
  soya: "Soya Products",
};

const categoryOrder: Product["category"][] = [
  "porridge",
  "cereal",
  "flour",
  "soya",
  "protein",
];

const categories = [
  { id: "all", label: "All Products" },
  ...categoryOrder
    .filter((category) =>
      products.some((product) => product.category === category)
    )
    .map((category) => ({
      id: category,
      label: categoryLabels[category],
    })),
];

const Products = () => {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts = useMemo(() => {
    return products.filter(
      (product) =>
        selectedCategory === "all" ||
        product.category === selectedCategory
    );
  }, [selectedCategory]);

  const handleCategorySelect = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedCategory("all");
  }, []);

  const handleRequestQuote = useCallback(
    (productId: string, productName: string) => {
      navigate("/bulk-orders", {
        state: {
          selectedProduct: productId,
          productName,
        },
      });
    },
    [navigate]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const selectedCategoryLabel =
    categories.find((category) => category.id === selectedCategory)
      ?.label || "All Products";

  return (
    <main className="min-h-screen bg-background">
      {/* Compact catalogue introduction */}
      <section className="border-b border-border bg-background">
        <div className="container mx-auto px-4 pb-7 pt-28 sm:pb-9 sm:pt-32">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-honey" />

                <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Mint & Honey Nourish
                </span>
              </div>

              <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Our Products
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                Explore our range of fortified food products, grain-based
                nutrition and plant protein solutions for households,
                institutions and supply partners.
              </p>
            </div>

            <div className="flex items-center gap-3 border-t border-border pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <span className="font-display text-3xl font-semibold text-foreground">
                {products.length.toString().padStart(2, "0")}
              </span>

              <span className="max-w-[90px] text-[9px] font-semibold uppercase leading-4 tracking-[0.16em] text-muted-foreground">
                Products in our range
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Product catalogue */}
      <section className="container mx-auto px-4 py-8 sm:py-10">
        {/* Category filters */}
        <div className="mb-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Browse by category
            </span>

            {selectedCategory !== "all" && (
              <button
                onClick={handleClearFilters}
                className="text-xs font-medium text-mint-dark underline underline-offset-4 transition-colors hover:text-foreground"
              >
                Clear selection
              </button>
            )}
          </div>

          <div
            className="flex gap-2 overflow-x-auto pb-2"
            role="group"
            aria-label="Filter products by category"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => handleCategorySelect(category.id)}
                  aria-pressed={isActive}
                  className={`shrink-0 border px-4 py-2.5 text-[11px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? "border-charcoal bg-charcoal text-white"
                      : "border-border bg-transparent text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results information */}
        <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
          <div>
            <span className="text-xs font-semibold text-foreground">
              {selectedCategoryLabel}
            </span>

            <span className="ml-2 text-xs text-muted-foreground">
              / {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </span>
          </div>

          <span className="hidden text-[9px] font-medium uppercase tracking-[0.15em] text-muted-foreground sm:block">
            Mint & Honey Collection
          </span>
        </div>

        {/* Product grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onRequestQuote={handleRequestQuote}
              />
            ))}
          </div>
        ) : (
          <div className="border border-border bg-card px-6 py-16 text-center">
            <h2 className="font-display text-xl font-semibold text-foreground">
              No products found
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              There are currently no products in this category.
            </p>

            <Button
              variant="outline"
              className="mt-5 rounded-none"
              onClick={handleClearFilters}
            >
              View All Products
            </Button>
          </div>
        )}
      </section>

      {/* Bulk supply CTA */}
      <section className="bg-muted/50">
        <div className="container mx-auto px-4 py-10 sm:py-14">
          <div className="relative overflow-hidden bg-charcoal px-6 py-9 text-white sm:px-10 sm:py-12 lg:px-14">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-white/10" />

            <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-honey">
                  Supply & Partnerships
                </span>

                <h2 className="mt-4 font-display text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
                  Looking for a reliable food supply partner?
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-6 text-white/65">
                  Talk to our team about bulk orders, institutional supply,
                  feeding programmes and product requirements.
                </p>
              </div>

              <Button
                variant="mint"
                size="lg"
                className="h-auto shrink-0 rounded-none px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.14em]"
                onClick={() => navigate("/bulk-orders")}
              >
                Discuss Bulk Orders
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Products;
