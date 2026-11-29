"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductArt } from "@/components/catalog/product-art";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const productHrefs = [
  "/product-category/elevator-control-panel",
  "/product-category/vvvf",
  "/product-category/tron3",
  "/product-category/megadrive",
];

const productCategories = ["elevator-control-panel", "vvvf", "tron3", "megadrive"];

export function ProductsSection() {
  const { dictionary, dir } = useLocale();
  const home = dictionary.home;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const pairs = [
    [0, 1],
    [2, 3],
  ] as const;

  return (
    <section aria-labelledby="products-heading" className="border-y bg-card/60">
      <div className="container py-12 md:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="products-heading"
            eyebrow={home.productsEyebrow}
            title={home.productsTitle}
            description={home.productsSubtitle}
          />
          <Link
            href="/product"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-brand"
          >
            {home.productsViewAll}
            <NextIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-3">
          {pairs.map(([a, b]) => {
            const left = home.products[a];
            const right = home.products[b];
            if (!left || !right) return null;
            return (
              <div key={left.name} className="grid gap-3 rounded-xl border bg-background p-3 sm:grid-cols-2 sm:gap-0 sm:p-0">
                {[
                  { product: left, index: a },
                  { product: right, index: b },
                ].map(({ product, index }, slot) => (
                  <Link
                    key={product.name}
                    href={productHrefs[index] ?? "/product"}
                    className={cn(
                      "rounded-lg p-4 transition-colors hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      slot === 1 && "sm:border-s",
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                        <ProductArt category={productCategories[index]} className="h-6 w-6" />
                      </span>
                      <div>
                        <p className="text-[11px] text-muted-foreground">{product.category}</p>
                        <h3 className="text-sm font-semibold">{product.name}</h3>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-6 text-muted-foreground">{product.description}</p>
                  </Link>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
