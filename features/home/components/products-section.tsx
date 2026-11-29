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

  return (
    <section aria-labelledby="products-heading" className="border-y bg-card/60">
      <div className="container py-16 md:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="products-heading"
            eyebrow={home.productsEyebrow}
            title={home.productsTitle}
            description={home.productsSubtitle}
          />
          <Link
            href="/product"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {home.productsViewAll}
            <NextIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {home.products.map((product, index) => {
            const featured = index === 0;
            return (
              <Link
                key={product.name}
                href={productHrefs[index] ?? "/product"}
                className={cn(
                  "group flex flex-col justify-between rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  featured
                    ? "border-primary bg-primary text-white"
                    : "bg-background hover:border-brand/60",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-lg",
                          featured ? "bg-white/10" : "bg-secondary",
                        )}
                      >
                        <ProductArt category={productCategories[index]} className="h-6 w-6" />
                      </span>
                      <span
                        className={cn(
                          "text-[11px] font-medium",
                          featured ? "text-brand" : "text-muted-foreground",
                        )}
                      >
                        {product.category}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "font-mono text-[11px]",
                        featured ? "text-white/40" : "text-muted-foreground",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p
                    className={cn(
                      "mt-8 text-4xl font-extrabold tracking-tight",
                      featured ? "text-white" : "text-foreground",
                    )}
                  >
                    {product.name}
                  </p>
                  <p
                    className={cn(
                      "mt-3 text-sm leading-7",
                      featured ? "text-slate-300" : "text-muted-foreground",
                    )}
                  >
                    {product.description}
                  </p>
                </div>

                <span
                  className={cn(
                    "mt-8 inline-flex items-center gap-1.5 text-xs font-medium",
                    featured ? "text-brand" : "text-foreground",
                  )}
                >
                  {home.productsCardCta}
                  <NextIcon
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
