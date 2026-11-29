/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowLeft, ExternalLink, MapPin, Phone } from "lucide-react";
import { ProductArt } from "@/components/catalog/product-art";
import { ProductCard } from "@/components/catalog/product-card";
import { formatProduct } from "@/lib/catalog";
import type { ButtonRow, ImageRow, PageRow, ProductRow } from "@/lib/db";
import type { ContactMap } from "@/lib/db";
import { localizeImage } from "@/lib/images";
import { pageExplanation, readableParagraphs } from "@/lib/readable-content";

interface ContentViewProps {
  page: PageRow;
  contacts: ContactMap;
  product?: ProductRow | null;
  related?: ProductRow[];
}

const IGNORED_PATHS = new Set([
  "/",
  "/product",
  "/support",
  "/green-motion",
  "/news",
  "/about-us",
  "/contact-us",
  "/terms-and-conditions",
  "/blog",
  "/agencies",
  "/download",
  "/education",
  "/gallery",
  "/projects",
  "/history",
  "/chart",
  "/achievements",
  "/satisfaction",
  "/فیلم",
]);

function toLocalHref(href: string): string | null {
  if (!href) return null;
  if (href.startsWith("#") || href.startsWith("javascript:") || href.startsWith("mailto:")) return null;
  if (href.startsWith("tel:")) return href;
  try {
    const url = new URL(href, "https://paarlift.com");
    if (url.hostname !== "paarlift.com" && url.hostname !== "www.paarlift.com") return href;
    const path = decodeURIComponent(url.pathname);
    return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path || "/";
  } catch {
    return null;
  }
}

function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href) && !/paarlift\.com/i.test(href);
}

function normalizePath(href: string): string {
  const path = href.split("?")[0].split("#")[0];
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

function cleanImages(images: ImageRow[]): ImageRow[] {
  const seen = new Set<string>();
  const out: ImageRow[] = [];
  for (const image of images) {
    const src = image.src?.trim();
    if (!src || seen.has(src)) continue;
    if (/logo|placeholder|icon|avatar|flag|clip-path-group|frame-36/i.test(src)) continue;
    if (!/^https?:\/\//i.test(src)) continue;
    const local = localizeImage(src);
    if (!local.startsWith("/")) continue;
    seen.add(src);
    out.push({ src: local, alt: image.alt || "پارلیفت" });
  }
  return out.slice(0, 9);
}

export function ContentView({ page, contacts, product, related = [] }: ContentViewProps) {
  const explanation = pageExplanation(page.path);
  const paragraphs = explanation ?? readableParagraphs(page.content);
  const images = cleanImages(page.images);
  const productView = product ? formatProduct(product) : null;
  const specs = productView?.specs ?? [];
  const heading = productView?.title ?? page.title;
  const selfPath = normalizePath(page.path);

  const buttons = page.buttons
    .map((button) => ({ ...button, href: toLocalHref(button.href) }))
    .filter((button): button is ButtonRow & { href: string } => Boolean(button.href))
    .slice(0, 4);

  const seen = new Set<string>();
  const links = page.links
    .map((link) => ({ ...link, href: toLocalHref(link.href) }))
    .filter((link): link is ButtonRow & { href: string } => Boolean(link.href))
    .filter((link) => !/^(Open|Close)\b/i.test(link.label))
    .filter((link) => {
      const path = normalizePath(link.href);
      if (IGNORED_PATHS.has(path) || path === selfPath) return false;
      if (seen.has(path)) return false;
      seen.add(path);
      return true;
    })
    .slice(0, 18);

  const subHeadings = page.headings.filter((heading) => {
    const text = heading.text.trim();
    return heading.level >= 2 && text && text !== page.title && !/^(Open|Close)\b/i.test(text);
  });
  const isProduct = page.type === "product";

  return (
    <div className="container py-10 md:py-14">
      <nav aria-label="مسیر صفحه" className="text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-brand">
              خانه
            </Link>
          </li>
          {isProduct ? (
            <>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/product" className="transition-colors hover:text-brand">
                  محصولات
                </Link>
              </li>
            </>
          ) : null}
          {isProduct && product?.category_slug ? (
            <>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/product-category/${product.category_slug}`}
                  className="transition-colors hover:text-brand"
                >
                  {product.category_name ?? "دسته محصول"}
                </Link>
              </li>
            </>
          ) : null}
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {heading}
          </li>
        </ol>
      </nav>

      <header className="mt-6 max-w-3xl">
        <h1 className="text-2xl font-bold leading-tight text-foreground md:text-4xl">{heading}</h1>
        {product?.category_slug ? (
          <Link
            href={`/product-category/${product.category_slug}`}
            className="mt-3 inline-flex rounded-full border bg-card px-3 py-1 text-xs font-medium text-brand transition-colors hover:border-brand"
          >
            دسته: {product.category_name ?? product.category_slug}
          </Link>
        ) : null}
        {page.description ? (
          <p className="mt-4 text-sm leading-8 text-muted-foreground md:text-base">{page.description}</p>
        ) : null}
        {buttons.length ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {buttons.map((button) =>
              isExternal(button.href) ? (
                <a
                  key={`${button.label}-${button.href}`}
                  href={button.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90"
                >
                  {button.label}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  key={`${button.label}-${button.href}`}
                  href={button.href}
                  className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90"
                >
                  {button.label}
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              ),
            )}
          </div>
        ) : null}
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0 space-y-8">
          {isProduct && productView ? (
            <div className="grid gap-6 rounded-2xl border bg-card p-6 sm:grid-cols-[180px_1fr] sm:items-center">
              <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-secondary via-card to-secondary/50 ring-1 ring-border">
                <span aria-hidden="true" className="absolute -start-6 -top-8 h-24 w-24 rounded-full border border-brand/15" />
                <span aria-hidden="true" className="absolute -bottom-10 -end-8 h-28 w-28 rounded-full bg-brand/5" />
                <ProductArt category={product?.category_slug} className="relative h-24 w-24" />
              </div>
              <div className="min-w-0">
                {productView.chips.length ? (
                  <div className="flex flex-wrap gap-1.5">
                    {productView.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-md bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                ) : null}
                {specs.length ? (
                  <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {specs.map((spec) => (
                      <div key={spec.label} className="rounded-lg border bg-background px-3 py-2.5">
                        <dt className="text-[10px] text-muted-foreground">{spec.label}</dt>
                        <dd className="mt-1 text-xs font-semibold text-foreground">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                <p className="mt-4 text-xs leading-6 text-muted-foreground">
                  مشخصات بالا از نام مدل استخراج شده است؛ برای تأیید نهایی با کارشناسان پارلیفت تماس
                  بگیرید.
                </p>
              </div>
            </div>
          ) : null}

          {images.length ? (
            <div className={isProduct ? "grid gap-3 sm:grid-cols-2" : "grid gap-3 sm:grid-cols-3"}>
              <img
                src={images[0].src}
                alt={images[0].alt}
                loading="eager"
                className={
                  isProduct
                    ? "col-span-full aspect-[16/9] w-full rounded-xl border bg-card object-contain p-4"
                    : "col-span-full aspect-[16/9] w-full rounded-xl border bg-card object-contain p-3"
                }
              />
              {images.slice(1).map((image) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-lg border bg-card object-contain p-2"
                />
              ))}
            </div>
          ) : null}

          {paragraphs.length ? (
            <div className="space-y-4">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-8 text-muted-foreground md:text-[15px]">
                  {paragraph}
                </p>
              ))}
            </div>
          ) : (
            <p className="rounded-lg border bg-card p-6 text-sm leading-8 text-muted-foreground">
              توضیح این صفحه هنوز روی سایت قرار نگرفته است. برای جزئیات همین موضوع با کارشناسان پار
              تماس بگیرید تا بر اساس ساختمان شما پاسخ داده شود.
            </p>
          )}

          {!explanation && links.length ? (
            <section aria-labelledby="page-links">
              <h2 id="page-links" className="flex items-center gap-3 text-sm font-semibold text-brand">
                <span className="h-px w-8 bg-brand" aria-hidden="true" />
                صفحات مرتبط
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target={isExternal(link.href) ? "_blank" : undefined}
                    rel={isExternal(link.href) ? "noreferrer" : undefined}
                    className="group flex items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3 text-sm transition-colors hover:border-brand"
                  >
                    <span className="text-foreground">{link.label}</span>
                    <ArrowLeft
                      className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {isProduct && related.length ? (
            <section aria-labelledby="related-products" className="scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-4">
                <div>
                  <h2 id="related-products" className="text-lg font-bold">
                    محصولات مرتبط در این دسته
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    مدل‌های دیگر همین خانواده را از نظر ظرفیت و سرعت مقایسه کنید.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 text-xs font-semibold">
                  {product?.category_slug ? (
                    <Link
                      href={`/product-category/${product.category_slug}`}
                      className="text-brand hover:underline"
                    >
                      همه محصولات این دسته
                    </Link>
                  ) : null}
                  <Link href="/product" className="text-brand hover:underline">
                    کاتالوگ کامل
                  </Link>
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {related.map((item) => (
                  <ProductCard key={item.slug} product={item} />
                ))}
              </div>
            </section>
          ) : null}
        </article>

        <aside className="space-y-5">
          <div className="rounded-xl bg-primary p-6 text-white">
            <h2 className="text-sm font-semibold">ارتباط با کارشناسان پارلیفت</h2>
            <p className="mt-2 text-xs leading-6 text-slate-400">
              برای مشاوره فنی، استعلام قیمت و انتخاب سیستم کنترل مناسب با ما تماس بگیرید.
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              <a
                href={`tel:${(contacts.phone ?? "79364000").replace(/-/g, "")}`}
                className="flex items-center gap-2 text-slate-200 transition-colors hover:text-white"
                dir="ltr"
              >
                <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
                021-{contacts.phone ?? "79364000"}
              </a>
              <a
                href={`tel:${contacts.service_phone ?? "79571000"}`}
                className="flex items-center gap-2 text-slate-200 transition-colors hover:text-white"
                dir="ltr"
              >
                <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
                {contacts.service_phone ?? "79571000"}
              </a>
              <p className="flex items-start gap-2 text-xs leading-6 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                {contacts.address ?? "تهران، میدان هروی، مجتمع تجاری هدیش، طبقه ۵ اداری، واحد ۵۱۱"}
              </p>
            </div>
            <Link
              href="/contact-us"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90"
            >
              مشاهده اطلاعات تماس
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {!explanation && subHeadings.length ? (
            <div className="rounded-xl border bg-card p-6">
              <h2 className="text-sm font-semibold">در این صفحه</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {subHeadings.slice(0, 10).map((heading) => (
                  <li key={`${heading.level}-${heading.text}`} className="border-s ps-3">
                    {heading.text}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}