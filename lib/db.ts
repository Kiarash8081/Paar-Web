import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { PRODUCT_DESCENDANTS } from "./catalog-data";

export type PageType =
  | "home"
  | "page"
  | "product"
  | "product-category"
  | "post"
  | "agency"
  | "gallery"
  | "download"
  | "category";

export interface HeadingRow {
  level: number;
  text: string;
}

export interface ImageRow {
  src: string;
  alt: string;
}

export interface ButtonRow {
  label: string;
  href: string;
}

export interface PageRow {
  id: number;
  url: string;
  path: string;
  slug: string;
  type: PageType;
  title: string;
  description: string;
  content: string;
  headings: HeadingRow[];
  images: ImageRow[];
  buttons: ButtonRow[];
  links: ButtonRow[];
  prices: string[];
}

export interface MenuItemRow {
  id: number;
  group_label: string;
  label: string;
  href: string;
  parent_label: string | null;
  sort: number;
}

export interface MenuGroup {
  label: string;
  href: string;
  children: { label: string; href: string }[];
}

export interface ProductRow {
  id: number;
  slug: string;
  name: string;
  url: string;
  category_slug: string | null;
  category_name: string | null;
  description: string;
  image: string | null;
  price: string | null;
  specs: HeadingRow[];
}

export interface PostRow {
  id: number;
  slug: string;
  title: string;
  url: string;
  excerpt: string;
  content: string;
  image: string | null;
}

export interface ContactMap {
  phone?: string;
  phone_sales?: string;
  fax?: string;
  email?: string;
  address?: string;
  service_address?: string;
  service_phone?: string;
  service_night?: string;
  agency_phone?: string;
  complaints?: string;
  website?: string;
}

const DB_PATH = path.join(process.cwd(), "data", "paarlift.db");

function hasDb(): boolean {
  return fs.existsSync(DB_PATH);
}

let connection: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (!connection) {
    connection = new DatabaseSync(DB_PATH, { readOnly: true });
  }
  return connection;
}

function normalizePath(value: string): string {
  const clean = value.split("?")[0].split("#")[0];
  let decoded = clean;
  try {
    decoded = decodeURIComponent(clean);
  } catch {
    // مسیرهایی که درصد در نامشان دارند کاری برای دیکد ندارند.
  }
  if (decoded.length > 1 && decoded.endsWith("/")) return decoded.slice(0, -1);
  return decoded;
}

const pageCache = new Map<string, PageRow | null>();

interface RawPage extends Omit<PageRow, "headings" | "images" | "buttons" | "links" | "prices"> {
  headings: string;
  images: string;
  buttons: string;
  links: string;
  prices: string;
}

function parsePage(raw: RawPage): PageRow {
  return {
    ...raw,
    headings: JSON.parse(raw.headings) as HeadingRow[],
    images: JSON.parse(raw.images) as ImageRow[],
    buttons: JSON.parse(raw.buttons) as ButtonRow[],
    links: JSON.parse(raw.links) as ButtonRow[],
    prices: JSON.parse(raw.prices) as string[],
  };
}

export function getPage(pagePath: string): PageRow | null {
  if (!hasDb()) return null;
  const key = normalizePath(pagePath);
  if (pageCache.has(key)) return pageCache.get(key) ?? null;
  const candidates = [key, `${key}/`].filter(Boolean);
  for (const candidate of candidates) {
    const row = getDb().prepare("SELECT * FROM pages WHERE path = ?").get(candidate) as RawPage | undefined;
    if (row) {
      const parsed = parsePage(row);
      pageCache.set(key, parsed);
      return parsed;
    }
  }
  pageCache.set(key, null);
  return null;
}

export function getPageBySlug(type: PageType, slug: string): PageRow | null {
  if (!hasDb()) return null;
  const row = getDb().prepare("SELECT * FROM pages WHERE type = ? AND slug = ?").get(type, slug) as RawPage | undefined;
  return row ? parsePage(row) : null;
}

export function getMenu(): MenuGroup[] {
  if (!hasDb()) return [];
  const rows = getDb()
    .prepare("SELECT * FROM menu_items ORDER BY id")
    .all() as unknown as MenuItemRow[];
  const counts = getProductCounts();
  const groups = new Map<string, MenuGroup>();
  for (const row of rows) {
    if (!row.parent_label) {
      groups.set(row.group_label, { label: row.label, href: row.href, children: [] });
    }
  }
  for (const row of rows) {
    if (!row.parent_label) continue;
    if (row.href.startsWith("/product-category/")) {
      const slug = row.href.replace("/product-category/", "").replace(/\/$/, "");
      const total = [slug, ...(PRODUCT_DESCENDANTS[slug] ?? [])].reduce(
        (sum, item) => sum + (counts[item] ?? 0),
        0,
      );
      if (!total) continue;
    }
    groups.get(row.group_label)?.children.push({ label: row.label, href: row.href });
  }
  return [...groups.values()];
}

export function getProductCounts(): Record<string, number> {
  if (!hasDb()) return {};
  const rows = getDb()
    .prepare("SELECT category_slug, COUNT(*) AS total FROM products GROUP BY category_slug")
    .all() as unknown as { category_slug: string | null; total: number }[];
  return Object.fromEntries(
    rows.filter((row) => row.category_slug).map((row) => [row.category_slug as string, row.total]),
  );
}

export function getProductCategories(): { slug: string; name: string; url: string }[] {
  if (!hasDb()) return [];
  return getDb()
    .prepare("SELECT slug, name, url FROM product_categories ORDER BY sort")
    .all() as unknown as { slug: string; name: string; url: string }[];
}

export function getProducts(categorySlug?: string): ProductRow[] {
  if (!hasDb()) return [];
  let rows: unknown[];
  if (categorySlug) {
    const slugs = [categorySlug, ...(PRODUCT_DESCENDANTS[categorySlug] ?? [])];
    const placeholders = slugs.map(() => "?").join(", ");
    rows = getDb()
      .prepare(`SELECT * FROM products WHERE category_slug IN (${placeholders}) ORDER BY name`)
      .all(...slugs);
  } else {
    rows = getDb().prepare("SELECT * FROM products ORDER BY category_name, name").all();
  }
  return (rows as (Omit<ProductRow, "specs"> & { specs: string })[]).map((row) => ({
    ...row,
    specs: JSON.parse(row.specs) as HeadingRow[],
  }));
}

export function getProduct(slug: string): ProductRow | null {
  if (!hasDb()) return null;
  const row = getDb().prepare("SELECT * FROM products WHERE slug = ?").get(slug) as
    | (Omit<ProductRow, "specs"> & { specs: string })
    | undefined;
  return row ? { ...row, specs: JSON.parse(row.specs) as HeadingRow[] } : null;
}

export function getPosts(limit = 12): PostRow[] {
  if (!hasDb()) return [];
  return getDb().prepare("SELECT * FROM posts ORDER BY id DESC LIMIT ?").all(limit) as unknown as PostRow[];
}

export function getPost(slug: string): PostRow | null {
  if (!hasDb()) return null;
  const row = getDb().prepare("SELECT * FROM posts WHERE slug = ?").get(slug) as PostRow | undefined;
  return row ?? null;
}

export function getContacts(): ContactMap {
  if (!hasDb()) return {};
  const rows = getDb().prepare("SELECT key, value FROM contacts").all() as unknown as { key: string; value: string }[];
  return Object.fromEntries(rows.map((row) => [row.key, row.value])) as ContactMap;
}

export function getAllPages(): { path: string; type: PageType; title: string }[] {
  if (!hasDb()) return [];
  return getDb()
    .prepare("SELECT path, type, title FROM pages ORDER BY id")
    .all() as unknown as { path: string; type: PageType; title: string }[];
}

export function getCrawledAt(): string | null {
  if (!hasDb()) return null;
  const row = getDb().prepare("SELECT value FROM meta WHERE key = 'crawled_at'").get() as { value: string } | undefined;
  return row?.value ?? null;
}