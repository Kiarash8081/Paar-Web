import type { Metadata } from "next";

import { site } from "./site";

export const SITE_URL = site.url.replace(/\/$/, "");

const DEFAULT_OG_IMAGE = {
  url: "/media/hero-poster.jpg",
  width: 1200,
  height: 630,
  alt: "پار صنعت صعود؛ سیستم کنترل آسانسور دانش‌بنیان",
};

export function pageOpenGraph(input: {
  title: string;
  description?: string;
  path: string;
  type?: "website" | "article";
}): Metadata["openGraph"] {
  return {
    type: input.type ?? "website",
    siteName: site.name,
    locale: "fa_IR",
    title: input.title,
    description: input.description,
    url: canonicalPath(input.path),
    images: [DEFAULT_OG_IMAGE],
  };
}

export function canonicalPath(value: string): string {
  const clean = value.split("?")[0].split("#")[0];
  if (!clean) return "/";
  if (clean.length > 1 && clean.endsWith("/")) return clean.slice(0, -1);
  return clean;
}

export function absoluteUrl(value: string): string {
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}${value.startsWith("/") ? value : `/${value}`}`;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(canonicalPath(item.path)),
    })),
  };
}

export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: site.legalName,
    alternateName: ["پارلیفت", site.latinName],
    url: SITE_URL,
    logo: absoluteUrl("/brand/paarlift-logo-red.png"),
    description:
      "شرکت دانش‌بنیان پار صنعت صعود (پارلیفت)؛ طراحی و تولید تابلو فرمان، موتور، درایو و سیستم‌های کنترل آسانسور با مهندسی داخلی و استاندارد EN 81.",
    slogan: "کنترل هوشمند آسانسور با مهندسی دانش‌بنیان",
    foundingDate: "1991",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: "تهران",
      addressCountry: "IR",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+982179364000",
        contactType: "sales",
        areaServed: "IR",
        availableLanguage: ["fa", "en", "ar", "zh"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+982179571000",
        contactType: "technical support",
        areaServed: "IR",
        availableLanguage: "fa",
      },
    ],
    sameAs: ["https://paarservice.com", "https://emsapp.ir"],
    knowsAbout: [
      "تابلو فرمان آسانسور",
      "درایو VVVF",
      "موتور گیرلس",
      "سیستم کنترل آسانسور",
      "آسانسور خورشیدی",
      "Green Motion",
      "قطعات آسانسور",
    ],
  };
}

export function websiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: site.name,
    inLanguage: "fa-IR",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export interface ProductJsonInput {
  name: string;
  description?: string;
  category?: string | null;
  path: string;
}

export function productJsonLd(input: ProductJsonInput): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description || undefined,
    category: input.category || undefined,
    url: absoluteUrl(canonicalPath(input.path)),
    brand: { "@type": "Brand", name: "پارلیفت" },
    manufacturer: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

export function collectionJsonLd(input: {
  name: string;
  description?: string;
  path: string;
  items: { name: string; path: string }[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description || undefined,
    url: absoluteUrl(canonicalPath(input.path)),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: input.items.length,
      itemListElement: input.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(canonicalPath(item.path)),
      })),
    },
  };
}