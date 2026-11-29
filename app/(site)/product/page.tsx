import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BadgeCheck } from "lucide-react";
import { ProductArt } from "@/components/catalog/product-art";
import { ProductCard } from "@/components/catalog/product-card";
import { JsonLd } from "@/components/seo/json-ld";
import {
  categoryTotal,
  dedupeProducts,
  faDigits,
  formatProduct,
  normalizeHref,
  PRODUCT_FAMILIES,
} from "@/lib/catalog";
import { getProductCategories, getProductCounts, getProducts } from "@/lib/db";
import { breadcrumbJsonLd, collectionJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "محصولات",
  description:
    "کاتالوگ محصولات دانش‌بنیان پارلیفت شامل تابلو فرمان، درایو VVVF، موتور گیرلس، نیم‌پک مگادرایو، پنل‌ها و قطعات مکانیکال آسانسور.",
  alternates: { canonical: "/product" },
  openGraph: pageOpenGraph({
    title: "کاتالوگ محصولات پارلیفت",
    description:
      "تابلو فرمان، درایو، موتور گیرلس، پنل و قطعات مکانیکال آسانسور؛ مشخصات فنی کامل محصولات دانش‌بنیان پارلیفت.",
    path: "/product",
  }),
};

function sortValue(product: { name: string }): number {
  const weight = product.name.match(/(\d{3,4})\s*kg/i)?.[1];
  if (weight) return Number(weight);
  const persons = product.name.match(/(\d+)\s*نفره/)?.[1];
  return persons ? Number(persons) : 0;
}

export default function ProductsPage() {
  const products = getProducts();
  const counts = getProductCounts();
  const categories = getProductCategories();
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
      .filter((item) => item.count > 0)
      .sort((a, b) => b.count - a.count);

    const familyProducts = dedupeProducts(
      products
        .filter((product) => family.categories.includes(product.category_slug ?? ""))
        .sort((a, b) => {
          const categoryOrder =
            family.categories.indexOf(a.category_slug ?? "") - family.categories.indexOf(b.category_slug ?? "");
          return categoryOrder || sortValue(a) - sortValue(b) || a.name.localeCompare(b.name, "fa");
        }),
    );

    return { ...family, items, products: familyProducts };
  }).filter((family) => family.items.length > 0);

  const activeCategoryCount = new Set(
    families.flatMap((family) => family.items.filter((item) => (counts[item.slug] ?? 0) > 0).map((item) => item.slug)),
  ).size;
  const uniqueProductCount = families.reduce((sum, family) => sum + family.products.length, 0);

  const structuredData = [
    collectionJsonLd({
      name: "کاتالوگ محصولات پارلیفت",
      description:
        "تابلو فرمان، درایو، موتور گیرلس، نیم‌پک، پنل و قطعات مکانیکال آسانسور با مشخصات فنی کامل.",
      path: "/product",
      items: families.flatMap((family) =>
        family.products.map((product) => ({
          name: formatProduct(product).title,
          path: product.url,
        })),
      ),
    }),
    breadcrumbJsonLd([
      { name: "خانه", path: "/" },
      { name: "محصولات", path: "/product" },
    ]),
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <div className="container py-10 md:py-14">
      <nav aria-label="مسیر صفحه" className="text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-brand">
              خانه
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            محصولات
          </li>
        </ol>
      </nav>

      <header className="relative mt-6 overflow-hidden rounded-2xl bg-primary px-6 py-10 text-white md:px-10 md:py-12">
        <span
          aria-hidden="true"
          className="absolute -end-24 -top-24 h-72 w-72 rounded-full border border-white/10"
        />
        <span aria-hidden="true" className="absolute -bottom-28 start-1/3 h-64 w-64 rounded-full bg-white/5" />

        <div className="relative grid gap-8 md:grid-cols-[1.5fr_auto] md:items-center">
          <div>
            <p className="flex items-center gap-2 text-xs font-medium text-brand">
              <span className="h-px w-6 bg-brand" aria-hidden="true" />
              کاتالوگ محصولات پارلیفت
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold text-white">
              <BadgeCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              محصولات دانش‌بنیان · ساخت ایران
            </span>
            <h1 className="mt-3 text-2xl font-extrabold leading-tight md:text-4xl">
              سیستم‌های کنترل آسانسور، از تابلو فرمان تا قطعات مکانیکال
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300">
              هر خانواده محصول با مشخصات فنی روشن دسته‌بندی شده است؛ ظرفیت، سرعت و نوع درایو هر مدل را
              ببینید و برای انتخاب دقیق با کارشناسان پارلیفت مشورت کنید.
            </p>
            <dl className="mt-7 grid max-w-lg grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <dt className="text-[10px] text-slate-400">محصولات</dt>
                <dd className="mt-1 text-xl font-bold">{faDigits(uniqueProductCount)}</dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <dt className="text-[10px] text-slate-400">دسته‌های فعال</dt>
                <dd className="mt-1 text-xl font-bold">{faDigits(activeCategoryCount)}</dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <dt className="text-[10px] text-slate-400">خانواده محصول</dt>
                <dd className="mt-1 text-xl font-bold">{faDigits(families.length)}</dd>
              </div>
            </dl>
          </div>

          <div className="hidden justify-center md:flex">
            <div className="flex h-44 w-44 items-center justify-center rounded-3xl bg-white/95 shadow-xl">
              <ProductArt category="tron3" priority className="h-28 w-28" />
            </div>
          </div>
        </div>
      </header>

      <section aria-labelledby="families-heading" className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="families-heading" className="text-lg font-bold">
              خانواده محصولات
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">برای دیدن لیست کامل هر دسته روی آن بزنید.</p>
          </div>
          <Link href="/contact-us" className="shrink-0 text-xs font-semibold text-brand hover:underline">
            مشاوره انتخاب محصول
          </Link>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {families.map((family) => (
            <section key={family.slug} className="rounded-2xl border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary">
                  <ProductArt category={family.categories[0]} className="h-8 w-8" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-foreground">{family.title}</h3>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {faDigits(family.products.length)} محصول
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-6 text-muted-foreground">{family.description}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {family.items.slice(0, 5).map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 rounded-md border bg-background px-2 py-1 text-[10px] font-medium text-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      {item.name}
                      <span className="text-muted-foreground">{faDigits(item.count)}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={`#family-${family.slug}`}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold text-brand hover:underline"
                  >
                    مشاهده همه
                    <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </section>
          ))}
        </div>
      </section>

      {families.map((family) =>
        family.products.length ? (
          <section key={family.slug} id={`family-${family.slug}`} aria-labelledby={`family-${family.slug}-title`} className="mt-14 scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border bg-secondary">
                  <ProductArt category={family.categories[0]} className="h-7 w-7" />
                </span>
                <div>
                  <h2 id={`family-${family.slug}-title`} className="text-lg font-bold">
                    {family.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">{family.description}</p>
                </div>
              </div>
              <span className="rounded-full border bg-card px-3 py-1 text-[11px] text-muted-foreground">
                {faDigits(family.products.length)} محصول
              </span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {family.products.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </section>
        ) : null,
      )}

      <section className="mt-14 rounded-2xl border bg-card p-6 md:flex md:items-center md:justify-between md:p-8">
        <div>
          <h2 className="text-lg font-bold">برای انتخاب دقیق محصول مشاوره بگیرید</h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            ظرفیت، سرعت و نوع درایو را با کارشناسان پارلیفت هماهنگ کنید تا بهترین ترکیب برای پروژه
            شما انتخاب شود.
          </p>
        </div>
        <Link
          href="/contact-us"
          className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90 md:mt-0"
        >
          ارتباط با کارشناسان
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
      </div>
    </>
  );
}