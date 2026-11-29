import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductArt } from "@/components/catalog/product-art";
import { ProductCard } from "@/components/catalog/product-card";
import { JsonLd } from "@/components/seo/json-ld";
import {
  categoryTotal,
  dedupeProducts,
  faDigits,
  formatProduct,
  normalizeHref,
  PRODUCT_DESCENDANTS,
  PRODUCT_FAMILIES,
} from "@/lib/catalog";
import { getPageBySlug, getProductCategories, getProductCounts, getProducts } from "@/lib/db";
import { breadcrumbJsonLd, collectionJsonLd, pageOpenGraph } from "@/lib/seo";

interface CategoryPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getProductCategories().map((category) => ({ slug: category.slug }));
}

function sortValue(product: { name: string }): number {
  const weight = product.name.match(/(\d{3,4})\s*kg/i)?.[1];
  if (weight) return Number(weight);
  const persons = product.name.match(/(\d+)\s*نفره/)?.[1];
  return persons ? Number(persons) : 0;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const page = getPageBySlug("product-category", params.slug);
  const category = getProductCategories().find((item) => item.slug === params.slug);
  const title = category?.name ?? page?.title ?? "دسته محصولات";
  return {
    title,
    description:
      page?.description ||
      `${title} پارلیفت؛ مشخصات فنی، ظرفیت و سرعت مدل‌ها، همراه با مشاوره انتخاب محصول و پشتیبانی فنی سراسری.`,
    alternates: { canonical: `/product-category/${params.slug}` },
    openGraph: pageOpenGraph({
      title,
      description:
        page?.description ||
        `${title} پارلیفت؛ مشخصات فنی، ظرفیت و سرعت مدل‌ها، همراه با مشاوره انتخاب محصول.`,
      path: `/product-category/${params.slug}`,
    }),
  };
}

export default function ProductCategoryPage({ params }: CategoryPageProps) {
  const page = getPageBySlug("product-category", params.slug);
  const products = getProducts(params.slug);
  const categories = getProductCategories();
  const counts = getProductCounts();
  const category = categories.find((item) => item.slug === params.slug);
  if (!page && !category && !products.length) notFound();

  const title = category?.name ?? page?.title ?? params.slug;
  const family = PRODUCT_FAMILIES.find((item) => item.categories.includes(params.slug));
  const total = categoryTotal(counts, params.slug);

  const related = (family?.categories ?? [])
    .filter((slug) => slug !== params.slug && categoryTotal(counts, slug) > 0)
    .map((slug) => categories.find((item) => item.slug === slug))
    .filter((item): item is { slug: string; name: string; url: string } => Boolean(item));

  const otherFamilies = PRODUCT_FAMILIES.filter(
    (item) => item.slug !== family?.slug && item.categories.some((slug) => categoryTotal(counts, slug) > 0),
  );

  const paragraphs = (page?.content ?? "")
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter((part) => part.length > 40)
    .slice(0, 3);

  const sortedProducts = dedupeProducts(
    [...products].sort((a, b) => sortValue(a) - sortValue(b) || a.name.localeCompare(b.name, "fa")),
  );
  const hasDescendants = (PRODUCT_DESCENDANTS[params.slug] ?? []).length > 0;

  const intro =
    page?.description?.trim() ||
    family?.description ||
    `محصولات دسته ${title} پارلیفت با مشخصات فنی کامل و پشتیبانی سراسری.`;

  const structuredData = [
    collectionJsonLd({
      name: title,
      description: intro,
      path: `/product-category/${params.slug}`,
      items: sortedProducts.map((product) => ({
        name: formatProduct(product).title,
        path: product.url,
      })),
    }),
    breadcrumbJsonLd([
      { name: "خانه", path: "/" },
      { name: "محصولات", path: "/product" },
      { name: title, path: `/product-category/${params.slug}` },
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
          <li>
            <Link href="/product" className="transition-colors hover:text-brand">
              محصولات
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {title}
          </li>
        </ol>
      </nav>

      <header className="mt-6 overflow-hidden rounded-2xl border bg-card">
        <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            {family ? (
              <p className="flex items-center gap-2 text-xs font-medium text-brand">
                <span className="h-px w-6 bg-brand" aria-hidden="true" />
                {family.title}
              </p>
            ) : null}
            <h1 className="mt-3 text-2xl font-bold leading-tight md:text-4xl">{title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-muted-foreground">{intro}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="rounded-full bg-secondary px-3 py-1 font-medium text-secondary-foreground">
                {faDigits(sortedProducts.length)} محصول
              </span>
              {hasDescendants ? (
                <span className="rounded-full border px-3 py-1 text-muted-foreground">
                  شامل مدل‌های زیردسته‌ها
                </span>
              ) : null}
              <Link href="/contact-us" className="rounded-full border px-3 py-1 font-semibold text-brand hover:border-brand">
                استعلام قیمت
              </Link>
            </div>
          </div>

          <div className="flex justify-center md:pe-4">
            <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary via-card to-secondary/50 ring-1 ring-border">
              <ProductArt category={params.slug} priority className="h-20 w-20" />
            </div>
          </div>
        </div>
      </header>

      {paragraphs.length ? (
        <div className="mt-6 max-w-3xl space-y-4">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-8 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      ) : null}

      <section aria-labelledby="category-products" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-4">
          <div>
            <h2 id="category-products" className="text-lg font-bold">
              محصولات این دسته
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">مشخصات خلاصه هر مدل روی کارت نمایش داده می‌شود.</p>
          </div>
          <Link href="/product" className="text-xs font-semibold text-brand hover:underline">
            همه محصولات
          </Link>
        </div>

        {sortedProducts.length ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border bg-card p-8 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
              <ProductArt category={params.slug} className="h-10 w-10" />
            </span>
            <h3 className="mt-4 text-base font-bold">محصولات این دسته در حال تکمیل است</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted-foreground">
              مدل‌های این خانواده در حال به‌روزرسانی است. برای دریافت لیست کامل و استعلام قیمت با
              کارشناسان پارلیفت تماس بگیرید یا سایر دسته‌ها را ببینید.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <Link
                href="/product"
                className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:bg-brand/90"
              >
                همه محصولات
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium hover:border-brand hover:text-brand"
              >
                تماس با کارشناسان
              </Link>
            </div>
          </div>
        )}
      </section>

      {related.length ? (
        <section aria-labelledby="related-categories" className="mt-10 rounded-2xl border bg-card p-6">
          <h2 id="related-categories" className="text-sm font-bold">
            دسته‌های مرتبط
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={normalizeHref(item.url)}
                className="inline-flex items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:border-brand hover:text-brand"
              >
                {item.name}
                <span className="text-[10px] text-muted-foreground">
                  {faDigits(categoryTotal(counts, item.slug))}
                </span>
              </Link>
            ))}
          </div>

          {otherFamilies.length ? (
            <div className="mt-5 border-t pt-4">
              <h3 className="text-xs font-semibold text-muted-foreground">سایر خانواده‌های محصول</h3>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                {otherFamilies.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/product#family-${item.slug}`}
                      className="text-[11px] font-medium text-foreground transition-colors hover:text-brand"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
    </>
  );
}