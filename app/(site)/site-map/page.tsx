import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, BookOpen, Building2, Network, Package } from "lucide-react";

import { ProductArt } from "@/components/catalog/product-art";
import { JsonLd } from "@/components/seo/json-ld";
import {
  dedupeProducts,
  faDigits,
  formatProduct,
  normalizeHref,
  PRODUCT_FAMILIES,
} from "@/lib/catalog";
import { getAllPages, getPosts, getProductCategories, getProducts } from "@/lib/db";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "نقشه سایت",
  description:
    "فهرست کامل صفحات پارلیفت: محصولات، دسته‌بندی‌ها، خدمات، نمایندگی‌ها، دانلود، آموزش، اخبار و مقالات فنی.",
  alternates: { canonical: "/site-map" },
  openGraph: pageOpenGraph({
    title: "نقشه کامل سایت پارلیفت",
    description:
      "همه صفحات، محصولات و دسته‌بندی‌های سایت پارلیفت در یک صفحه؛ دسترسی سریع به خدمات، دانلود، آموزش و مقالات.",
    path: "/site-map",
  }),
};

const mainLinks = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/product", label: "همه محصولات" },
  { href: "/about-us", label: "درباره شرکت دانش‌بنیان" },
  { href: "/contact-us", label: "تماس با ما" },
  { href: "/support", label: "پشتیبانی ۲۴ ساعته" },
  { href: "/agencies", label: "نمایندگی‌ها" },
  { href: "/download", label: "دانلود کاتالوگ" },
  { href: "/education", label: "آموزش" },
  { href: "/blog", label: "مقالات فنی" },
  { href: "/news", label: "اخبار" },
  { href: "/green-motion", label: "Green Motion" },
  { href: "/terms-and-conditions", label: "قوانین و مقررات" },
];

const pageLabels: Record<string, string> = {
  page: "صفحات شرکت",
  agency: "نمایندگی‌ها",
  download: "دانلودها",
  gallery: "گالری",
  category: "دسته‌های محتوا",
};

export default function SiteMapPage() {
  const categories = getProductCategories();
  const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));
  const products = dedupeProducts(getProducts());
  const posts = getPosts(50);

  const families = PRODUCT_FAMILIES.map((family) => {
    const familyProducts = products.filter((product) =>
      family.categories.includes(product.category_slug ?? ""),
    );
    const familyCategories = family.categories
      .map((slug) => categoryBySlug.get(slug))
      .filter((item): item is { slug: string; name: string; url: string } => Boolean(item))
      .filter((item) => familyProducts.some((product) => product.category_slug === item.slug));
    return { ...family, categories: familyCategories, products: familyProducts };
  }).filter((family) => family.products.length > 0);

  const contentPages = getAllPages().filter(
    (page) =>
      page.type !== "home" &&
      page.type !== "product" &&
      page.type !== "product-category" &&
      page.type !== "post" &&
      page.path.startsWith("/"),
  );

  const groupedPages = contentPages.reduce<Record<string, { path: string; title: string }[]>>(
    (groups, page) => {
      const bucket = pageLabels[page.type] ?? "سایر صفحات";
      groups[bucket] = groups[bucket] ?? [];
      groups[bucket].push({ path: page.path, title: page.title });
      return groups;
    },
    {},
  );

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "نقشه سایت", path: "/site-map" },
        ])}
      />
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
              نقشه سایت
            </li>
          </ol>
        </nav>

        <header className="relative mt-6 overflow-hidden rounded-3xl border bg-card p-6 md:p-10">
          <span aria-hidden="true" className="aurora-blob -end-20 -top-24 h-64 w-64 bg-brand/25" />
          <div className="bg-grid-fade pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-[11px] font-bold text-brand">
              <Network className="h-4 w-4" aria-hidden="true" />
              نقشه کامل محتوا
            </span>
            <h1 className="mt-4 text-2xl font-extrabold leading-tight md:text-4xl">
              همه مسیرهای سایت، در یک صفحه
            </h1>
            <p className="mt-3 text-sm leading-8 text-muted-foreground">
              {faDigits(products.length)} محصول، {faDigits(categories.length)} دسته محصول و تمام
              صفحات خدمات، آموزش و مقالات پارلیفت؛ برای رسیدن سریع‌تر به اطلاعات مورد نیاز.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1 font-medium">
                <BadgeCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                شرکت دانش‌بنیان
              </span>
              <Link
                href="/product"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 font-semibold text-brand-foreground hover:bg-brand/90"
              >
                کاتالوگ محصولات
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </header>

        <section aria-labelledby="main-links" className="mt-10 rounded-2xl border bg-card p-6">
          <h2 id="main-links" className="text-sm font-bold">
            مسیرهای اصلی
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {mainLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-brand"
                >
                  <span className="h-1 w-1 rounded-full bg-brand/70" aria-hidden="true" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="site-map-products" className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-brand">
                <Package className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 id="site-map-products" className="text-lg font-bold">
                  محصولات و دسته‌بندی‌ها
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {faDigits(products.length)} محصول در {faDigits(families.length)} خانواده
                </p>
              </div>
            </div>
            <Link href="/product" className="text-xs font-semibold text-brand hover:underline">
              صفحه کامل کاتالوگ
            </Link>
          </div>

          <div className="mt-6 space-y-8">
            {families.map((family) => (
              <div key={family.slug}>
                <div className="flex items-center gap-2">
                  <ProductArt category={family.categories[0]?.slug} className="h-6 w-6" />
                  <h3 className="text-sm font-bold">{family.title}</h3>
                  <Link
                    href={`/product#family-${family.slug}`}
                    className="text-[10px] font-semibold text-brand hover:underline"
                  >
                    مشاهده خانواده
                  </Link>
                </div>

                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                  {family.categories.map((category) => (
                    <li key={category.slug}>
                      <Link
                        href={normalizeHref(category.url)}
                        className="text-[11px] font-semibold text-foreground transition-colors hover:text-brand"
                      >
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>

                <ul className="mt-3 grid gap-x-6 gap-y-1.5 border-s ps-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {family.products.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={normalizeHref(product.url)}
                        className="text-[11px] leading-6 text-muted-foreground transition-colors hover:text-brand"
                      >
                        {formatProduct(product).title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {Object.entries(groupedPages).map(([label, pages]) => (
          <section key={label} aria-labelledby={`group-${label}`} className="mt-10">
            <div className="flex items-center gap-3 border-b pb-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-brand">
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 id={`group-${label}`} className="text-sm font-bold">
                {label}
              </h2>
              <span className="text-[10px] text-muted-foreground">{faDigits(pages.length)} صفحه</span>
            </div>
            <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((page) => (
                <li key={page.path}>
                  <Link
                    href={normalizeHref(page.path)}
                    className="inline-flex items-start gap-1.5 text-xs leading-6 text-muted-foreground transition-colors hover:text-brand"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand/60" aria-hidden="true" />
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {posts.length ? (
          <section aria-labelledby="site-map-posts" className="mt-10 rounded-2xl border bg-card p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-brand">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 id="site-map-posts" className="text-sm font-bold">
                مقالات فنی
              </h2>
            </div>
            <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {posts.map((post) => (
                <li key={post.url}>
                  <Link
                    href={normalizeHref(post.url)}
                    className="text-xs leading-6 text-muted-foreground transition-colors hover:text-brand"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  );
}