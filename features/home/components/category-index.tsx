import Link from "next/link";
import { ArrowLeft, Network } from "lucide-react";
import { ProductArt } from "@/components/catalog/product-art";
import { categoryTotal, faDigits, normalizeHref, PRODUCT_FAMILIES } from "@/lib/catalog";
import { getProductCategories, getProductCounts } from "@/lib/db";

const quickLinks = [
  { href: "/support", label: "پشتیبانی ۲۴ ساعته" },
  { href: "/agencies", label: "نمایندگی‌ها" },
  { href: "/download", label: "دانلود کاتالوگ" },
  { href: "/education", label: "آموزش" },
  { href: "/blog", label: "مقالات فنی" },
  { href: "/about-us", label: "درباره شرکت دانش‌بنیان" },
];

export function CategoryIndex() {
  const categories = getProductCategories();
  const counts = getProductCounts();
  const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));

  const families = PRODUCT_FAMILIES.map((family) => {
    const items = family.categories
      .map((slug) => {
        const category = categoryBySlug.get(slug);
        return {
          slug,
          name: category?.name ?? slug,
          href: normalizeHref(category?.url ?? `/product-category/${slug}`),
          count: categoryTotal(counts, slug),
        };
      })
      .filter((item) => item.count > 0);
    return { ...family, items };
  }).filter((family) => family.items.length > 0);

  return (
    <section aria-labelledby="category-index-heading" className="border-t bg-card/40">
      <div className="container py-16 md:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-semibold text-brand">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              نقشه محصولات
            </p>
            <h2
              id="category-index-heading"
              className="mt-4 text-2xl font-bold leading-[1.4] tracking-tight md:text-4xl"
            >
              کاوش سریع در خانواده‌های محصول
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              از هر نقطه این نقشه به دسته و مدل مورد نیازتان برسید؛ همه دسته‌ها به صفحه محصولات و
              مشخصات فنی متصل‌اند.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href="/product"
              className="inline-flex items-center gap-1.5 rounded-md bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground transition-colors hover:bg-brand/90"
            >
              همه محصولات
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/site-map"
              className="inline-flex items-center gap-1.5 rounded-md border bg-background px-4 py-2 text-xs font-semibold transition-colors hover:border-brand hover:text-brand"
            >
              <Network className="h-3.5 w-3.5" aria-hidden="true" />
              نقشه کامل سایت
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-3">
          {Array.from({ length: Math.ceil(families.length / 2) }, (_, pairIndex) => {
            const left = families[pairIndex * 2];
            const right = families[pairIndex * 2 + 1];
            if (!left) return null;
            const pair = right ? [left, right] : [left];
            return (
              <div key={left.slug} className="rounded-2xl border bg-background p-3 sm:p-4">
                <div className={`grid gap-4 ${right ? "sm:grid-cols-2" : ""}`}>
                  {pair.map((family, slot) => (
                    <div
                      key={family.slug}
                      className={slot > 0 ? "border-t border-border/70 pt-4 sm:border-t-0 sm:border-s sm:ps-4 sm:pt-0" : undefined}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary">
                            <ProductArt category={family.categories[0]} className="h-6 w-6" />
                          </span>
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold">{family.title}</h3>
                            <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">
                              {family.description}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full border px-2 py-0.5 text-[10px] text-muted-foreground">
                          {faDigits(family.items.length)} دسته
                        </span>
                      </div>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {family.items.slice(0, 6).map((item) => (
                          <li key={item.slug}>
                            <Link
                              href={item.href}
                              className="inline-flex items-center gap-1 rounded-md border bg-card px-2 py-1 text-[10px] font-medium transition-colors hover:border-brand hover:text-brand"
                            >
                              {item.name}
                              <span className="text-muted-foreground">{faDigits(item.count)}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <nav aria-label="مسیرهای پیشنهادی" className="mt-8 rounded-2xl border bg-background p-5">
          <h3 className="text-xs font-bold text-foreground">مسیرهای پیشنهادی</h3>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-brand"
                >
                  <span className="h-1 w-1 rounded-full bg-brand/70" aria-hidden="true" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}