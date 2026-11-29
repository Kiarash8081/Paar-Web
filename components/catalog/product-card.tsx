import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductArt } from "@/components/catalog/product-art";
import { formatProduct, normalizeHref } from "@/lib/catalog";
import type { ProductRow } from "@/lib/db";

interface ProductCardProps {
  product: ProductRow;
}

export function ProductCard({ product }: ProductCardProps) {
  const view = formatProduct(product);

  return (
    <Link
      href={normalizeHref(product.url)}
      className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <div className="relative flex h-32 items-center justify-center overflow-hidden border-b bg-gradient-to-br from-secondary via-card to-secondary/60">
        <span
          aria-hidden="true"
          className="absolute -start-8 -top-12 h-32 w-32 rounded-full border border-brand/15"
        />
        <span aria-hidden="true" className="absolute -end-10 -bottom-14 h-36 w-36 rounded-full bg-brand/5" />
        {product.category_name ? (
          <span className="absolute start-3 top-3 rounded-full border bg-background/85 px-2.5 py-1 text-[10px] font-medium text-muted-foreground backdrop-blur">
            {product.category_name}
          </span>
        ) : null}
        <ProductArt
          category={product.category_slug}
          className="relative h-16 w-16 drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-sm font-bold leading-7 text-foreground">{view.title}</h3>
        {view.detail ? (
          <p className="mt-1 line-clamp-1 text-[11px] text-muted-foreground">{view.detail}</p>
        ) : null}

        {view.chips.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {view.chips.slice(0, 3).map((chip) => (
              <span
                key={chip}
                className="rounded-md bg-secondary px-2 py-1 text-[10px] font-medium text-secondary-foreground"
              >
                {chip}
              </span>
            ))}
          </div>
        ) : null}

        <span className="mt-auto flex items-center justify-between border-t pt-3 text-xs font-semibold text-brand">
          مشاهده جزئیات
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}