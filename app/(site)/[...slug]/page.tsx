import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/json-ld";
import { ContentView } from "@/features/content/components/content-view";
import { dedupeProducts, formatProduct } from "@/lib/catalog";
import { getAllPages, getContacts, getPage, getProduct, getProducts } from "@/lib/db";
import { breadcrumbJsonLd, canonicalPath, pageOpenGraph, productJsonLd } from "@/lib/seo";

interface CatchAllProps {
  params: { slug: string[] };
}

export function generateStaticParams() {
  const reserved = new Set([
    "about",
    "about-us",
    "blog",
    "boards",
    "contact-us",
    "news",
    "product",
    "product-category",
    "projects",
    "requests",
    "site-map",
    "login",
    "register",
    "dashboard",
  ]);

  return getAllPages()
    .map((page) => page.path.replace(/^\//, "").split("/").filter(Boolean))
    .filter((slug) => slug.length > 0 && !reserved.has(slug[0]!))
    .map((slug) => ({ slug }));
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function pagePath(params: CatchAllProps["params"]): string {
  return `/${params.slug.map(safeDecode).join("/")}`;
}

export async function generateMetadata({ params }: CatchAllProps): Promise<Metadata> {
  const page = getPage(pagePath(params));
  if (!page) return { title: "صفحه پیدا نشد" };
  const product = page.type === "product" ? getProduct(page.slug) : null;
  const title = product ? formatProduct(product).title : page.title;
  const description =
    page.description ||
    (product
      ? `${title} از پارلیفت؛ مشخصات فنی، ظرفیت و سرعت مدل، با پشتیبانی فنی سراسری و مشاوره انتخاب محصول.`
      : undefined);
  const canonical = canonicalPath(page.path || pagePath(params));

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: pageOpenGraph({
      title,
      description,
      path: canonical,
      type: product ? "article" : "website",
    }),
  };
}

export default function CatchAllPage({ params }: CatchAllProps) {
  const page = getPage(pagePath(params));
  if (!page) notFound();
  const contacts = getContacts();
  const product = page.type === "product" ? getProduct(page.slug) : null;

  const related = product?.category_slug
    ? dedupeProducts(getProducts(product.category_slug))
        .filter((item) => item.slug !== product.slug)
        .slice(0, 8)
    : [];

  const path = canonicalPath(page.path || pagePath(params));
  const structuredData = product
    ? [
        productJsonLd({
          name: formatProduct(product).title,
          description: page.description || product.description,
          category: product.category_name,
          path,
        }),
        breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "محصولات", path: "/product" },
          ...(product.category_slug
            ? [{ name: product.category_name ?? "دسته محصول", path: `/product-category/${product.category_slug}` }]
            : []),
          { name: formatProduct(product).title, path },
        ]),
      ]
    : null;

  return (
    <>
      {structuredData ? <JsonLd data={structuredData} /> : null}
      <ContentView page={page} contacts={contacts} product={product} related={related} />
    </>
  );
}