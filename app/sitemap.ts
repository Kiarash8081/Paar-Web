import type { MetadataRoute } from "next";

import { getAllPages, getPosts, getProductCategories, getProducts } from "@/lib/db";
import { absoluteUrl, canonicalPath } from "@/lib/seo";

const EXCLUDED_PREFIXES = ["/dashboard", "/requests", "/login", "/register", "/api/"];

function isIndexable(path: string): boolean {
  const clean = canonicalPath(path);
  return !EXCLUDED_PREFIXES.some((prefix) => clean === prefix || clean.startsWith(prefix));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries = new Map<
    string,
    { lastModified: Date; changeFrequency: "daily" | "weekly" | "monthly"; priority: number }
  >();

  const add = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly") => {
    const clean = canonicalPath(path);
    if (!isIndexable(clean) || entries.has(clean)) return;
    entries.set(clean, { lastModified: now, changeFrequency, priority });
  };

  add("/", 1, "daily");
  add("/product", 0.9, "weekly");
  add("/contact-us", 0.8, "monthly");
  add("/site-map", 0.4, "monthly");

  for (const page of getAllPages()) {
    if (page.type === "home" || page.type === "product" || page.type === "product-category") continue;
    if (!page.path.startsWith("/")) continue;
    add(page.path, 0.5, "monthly");
  }

  for (const category of getProductCategories()) {
    add(category.url, 0.7, "weekly");
  }

  for (const product of getProducts()) {
    add(product.url, 0.6, "weekly");
  }

  for (const post of getPosts(100)) {
    add(post.url, 0.5, "monthly");
  }

  return [...entries.entries()].map(([path, meta]) => ({
    url: absoluteUrl(path),
    lastModified: meta.lastModified,
    changeFrequency: meta.changeFrequency,
    priority: meta.priority,
  }));
}