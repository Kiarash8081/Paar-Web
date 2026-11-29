import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const ROOT = path.resolve(import.meta.dirname, "..");
const CRAWL = path.join(ROOT, "data", "crawl.json");
const URLS_FILE = path.join(ROOT, "data", "urls.txt");
const DB_FILE = path.join(ROOT, "data", "paarlift.db");

if (!fs.existsSync(CRAWL)) {
  console.error("crawl.json not found; run scripts/wayback.mjs or scripts/scrape.mjs first.");
  process.exit(1);
}

const crawl = JSON.parse(fs.readFileSync(CRAWL, "utf8"));
const pages = crawl.pages ?? [];
const crawledPaths = new Set(pages.map((p) => p.path));
const urls = fs
  .readFileSync(URLS_FILE, "utf8")
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean);

const MENU_GROUPS = [
  {
    label: "محصولات",
    href: "/product/",
    children: [
      ["تابلو فرمان", "/product-category/elevator-control-panel/"],
      ["درایو VVVF", "/product-category/vvvf/"],
      ["کنترل مقصد", "/product-category/destination-control-system/"],
      ["نجات اضطراری", "/product-category/emergency-rescue-system/"],
      ["موتور گیرلس", "/product-category/gearless-engine/"],
      ["گیرلس TRON3", "/product-category/tron3/"],
      ["گیرلس TRON5", "/product-category/tron5/"],
      ["گیرلس پریمات", "/product-category/primat/"],
      ["گیرلس وبر", "/product-category/weber-gearless-engine/"],
      ["گیربکس", "/product-category/gearbox/"],
      ["هیدرولیک", "/product-category/hydraulic/"],
      ["زیل آبگ", "/product-category/ziehl-abegg/"],
      ["نیم‌پک مگادرایو", "/product-category/megadrive/"],
      ["مگادرایو ۱۳ نفره", "/product-category/13-megadrive/"],
      ["مگادرایو ۱۵ نفره", "/product-category/megadrive-15/"],
      ["مگادرایو ۶ نفره", "/product-category/megadrive-6/"],
      ["مگادرایو ۸ نفره", "/product-category/megadrive-8/"],
      ["نیم‌پک", "/product-category/nim-pack/"],
      ["نیم‌پک وبر", "/product-category/weber/"],
      ["وبر ۶ نفره", "/product-category/weber-6/"],
      ["وبر ۸ نفره", "/product-category/weber-8/"],
      ["شستی و پنل طبقات", "/product-category/shasti-ehzar/"],
      ["پنل داخل کابین", "/product-category/inside-panel/"],
      ["پنل سروری", "/product-category/server-panel/"],
      ["پنل طبقات", "/product-category/floor-panel/"],
      ["سردری", "/product-category/sardari/"],
      ["کلید و نمایشگر", "/product-category/key-and-display/"],
      ["قطعات مکانیکال", "/product-category/mechanical-parts/"],
      ["درب", "/product-category/door/"],
      ["ریل", "/product-category/rail/"],
      ["سیم بکسل", "/product-category/tow-wire/"],
      ["فلکه", "/product-category/square/"],
      ["تجهیزات جانبی", "/product-category/accessories/"],
      ["وارداتی", "/product-category/import/"],
      ["تولیدی", "/product-category/productive/"],
    ],
  },
  {
    label: "خدمات مشتریان",
    href: "/support/",
    children: [
      ["خدمات پشتیبانی ۲۴ ساعته", "/support/"],
      ["پارسرویس پشتیبان", "/support-parservice/"],
      ["نمایندگی‌ها", "/agencies/"],
      ["فروش", "/agency-services/sales/"],
      ["خدمات پس از فروش", "/agency-services/after-sales/"],
      ["دانلود", "/download/"],
      ["آموزش", "/education/"],
      ["مقالات", "/blog/"],
    ],
  },
  {
    label: "نوآوری‌ها",
    href: "/green-motion/",
    children: [
      ["تکنولوژی Green Motion", "/green-motion/"],
      ["آسانسور خورشیدی", "/solar-elevator/"],
      ["تاریخچه", "/history/"],
      ["چارت سازمانی", "/chart/"],
      ["دستاوردها", "/achievements/"],
      ["پروژه‌ها", "/projects/"],
      ["گالری عکس", "/gallery/"],
      ["گالری فیلم", "/فیلم/"],
      ["رضایت‌مندی", "/satisfaction/"],
    ],
  },
  { label: "اخبار", href: "/news/", children: [] },
  { label: "درباره ما", href: "/about-us/", children: [] },
  { label: "تماس با ما", href: "/contact-us/", children: [] },
  { label: "قوانین و مقررات", href: "/terms-and-conditions/", children: [] },
];

const CONTACTS = [
  ["phone", "79364000"],
  ["phone_sales", "104-107"],
  ["fax", "79364333"],
  ["email", "info@paarlift.com"],
  ["address", "تهران، میدان هروی، خیابان موسوی، روبروی خیابان شمشاد، پلاک ۱۴، مجتمع تجاری هدیش، طبقه ۵ اداری، واحد ۵۱۱"],
  ["service_address", "خیابان استاد حسن بنا شمالی، نرسیده به میدان شریفی، نبش خیابان فرزاد، پلاک ۲، مجتمع نارین، ورودی B، طبقه دوم"],
  ["service_phone", "79571000"],
  ["service_night", "02122976089"],
  ["agency_phone", "02122971680"],
  ["complaints", "79364000"],
  ["website", "https://paarlift.com"],
];

const CATEGORY_LABELS = new Map(
  MENU_GROUPS.flatMap((group) => group.children)
    .filter(([, href]) => href.startsWith("/product-category/"))
    .map(([label, href]) => [href, label]),
);

function pathOf(url) {
  try {
    return decodeURIComponent(new URL(url).pathname);
  } catch {
    return "/";
  }
}

function typeOf(decodedPath) {
  const segments = decodedPath.split("/").filter(Boolean);
  if (decodedPath === "/") return "home";
  if (segments[0] === "product") return "product";
  if (segments[0] === "product-category") return "product-category";
  if (segments[0] === "blog") return "post";
  if (segments[0] === "agencies") return "agency";
  if (segments[0] === "gallery") return "gallery";
  if (segments[0] === "download") return "download";
  if (segments[0] === "category") return "category";
  return "page";
}

function titleFromPath(decodedPath) {
  const label = CATEGORY_LABELS.get(decodedPath.endsWith("/") ? decodedPath : `${decodedPath}/`);
  if (label) return label;
  const slug = decodedPath.split("/").filter(Boolean).at(-1) ?? "خانه";
  return decodeURIComponent(slug).replace(/-/g, " ").trim() || "خانه";
}

const fallbackPages = [];
for (const url of urls) {
  const decodedPath = pathOf(url);
  if (crawledPaths.has(decodedPath)) continue;
  if (fallbackPages.some((page) => page.path === decodedPath)) continue;
  const normalized = decodedPath.endsWith("/") || decodedPath === "/" ? decodedPath : `${decodedPath}/`;
  fallbackPages.push({
    url,
    path: normalized,
    slug: normalized.split("/").filter(Boolean).at(-1) ?? "home",
    type: typeOf(normalized),
    title: titleFromPath(normalized),
    description: "",
    content: "",
    headings: [],
    images: [],
    buttons: [],
    links: [],
    prices: [],
  });
}

const allPages = [...pages];
for (const page of fallbackPages) {
  if (!allPages.some((item) => item.path === page.path)) allPages.push(page);
}

if (fs.existsSync(DB_FILE)) fs.rmSync(DB_FILE);

const db = new DatabaseSync(DB_FILE);
db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE pages (
    id INTEGER PRIMARY KEY,
    url TEXT UNIQUE NOT NULL,
    path TEXT UNIQUE NOT NULL,
    slug TEXT NOT NULL,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    content TEXT DEFAULT '',
    headings TEXT DEFAULT '[]',
    images TEXT DEFAULT '[]',
    buttons TEXT DEFAULT '[]',
    links TEXT DEFAULT '[]',
    prices TEXT DEFAULT '[]',
    crawled_at TEXT
  );

  CREATE TABLE menu_items (
    id INTEGER PRIMARY KEY,
    group_label TEXT NOT NULL,
    label TEXT NOT NULL,
    href TEXT NOT NULL,
    parent_label TEXT,
    sort INTEGER NOT NULL
  );

  CREATE TABLE product_categories (
    id INTEGER PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    sort INTEGER NOT NULL
  );

  CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    category_slug TEXT,
    category_name TEXT,
    description TEXT DEFAULT '',
    image TEXT,
    price TEXT,
    specs TEXT DEFAULT '[]'
  );

  CREATE TABLE posts (
    id INTEGER PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    excerpt TEXT DEFAULT '',
    content TEXT DEFAULT '',
    image TEXT
  );

  CREATE TABLE contacts (
    id INTEGER PRIMARY KEY,
    key TEXT UNIQUE NOT NULL,
    value TEXT NOT NULL
  );

  CREATE TABLE meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE INDEX idx_pages_type ON pages(type);
  CREATE INDEX idx_products_category ON products(category_slug);
`);

const insertPage = db.prepare(
  `INSERT OR IGNORE INTO pages (url, path, slug, type, title, description, content, headings, images, buttons, links, prices, crawled_at)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
);
const insertMenu = db.prepare(
  `INSERT INTO menu_items (group_label, label, href, parent_label, sort) VALUES (?, ?, ?, ?, ?)`,
);
const insertCategory = db.prepare(
  `INSERT OR IGNORE INTO product_categories (slug, name, url, sort) VALUES (?, ?, ?, ?)`,
);
const insertProduct = db.prepare(
  `INSERT OR REPLACE INTO products (slug, name, url, category_slug, category_name, description, image, price, specs)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
);
const insertPost = db.prepare(
  `INSERT OR REPLACE INTO posts (slug, title, url, excerpt, content, image) VALUES (?, ?, ?, ?, ?, ?)`,
);
const insertContact = db.prepare(`INSERT OR REPLACE INTO contacts (key, value) VALUES (?, ?)`);

db.exec("BEGIN");
for (const page of allPages) {
  insertPage.run(
    page.url,
    page.path,
    page.slug,
    page.type,
    page.title,
    page.description ?? "",
    page.paragraphs?.length ? page.paragraphs.join("\n\n") : (page.content ?? ""),
    JSON.stringify(page.headings ?? []),
    JSON.stringify(page.images ?? []),
    JSON.stringify(page.buttons ?? []),
    JSON.stringify(page.links ?? []),
    JSON.stringify(page.prices ?? []),
    crawl.crawledAt ?? null,
  );
}

let sort = 0;
for (const group of MENU_GROUPS) {
  insertMenu.run(group.label, group.label, group.href, null, sort++);
  let childSort = 0;
  for (const [label, href] of group.children) {
    insertMenu.run(group.label, label, href, group.label, childSort++);
  }
}

const categoryByPath = new Map();
for (const group of MENU_GROUPS) {
  for (const [label, href] of group.children) {
    if (href.startsWith("/product-category/")) categoryByPath.set(href, label);
  }
}
let categorySort = 0;
for (const [href, name] of categoryByPath) {
  insertCategory.run(href.replace(/^\/product-category\//, "").replace(/\/$/, ""), name, href, categorySort++);
}

const seenCategorySlugs = new Set(
  [...categoryByPath.keys()].map((href) => href.replace(/^\/product-category\//, "").replace(/\/$/, "")),
);
for (const url of urls) {
  const decodedPath = pathOf(url);
  if (!/^\/product-category\/.+\/$/.test(decodedPath)) continue;
  const slug = decodedPath.replace(/^\/product-category\//, "").replace(/\/$/, "");
  if (!slug || seenCategorySlugs.has(slug)) continue;
  seenCategorySlugs.add(slug);
  insertCategory.run(slug, titleFromPath(decodedPath), decodedPath, categorySort++);
}

const categoryByProduct = new Map();
for (const page of pages) {
  if (page.type !== "product-category") continue;
  for (const link of page.links ?? []) {
    const match = pathOf(link.href).match(/^\/product\/([^/]+)\/?$/);
    if (match && !categoryByProduct.has(match[1])) {
      categoryByProduct.set(match[1], {
        slug: page.path.replace(/^\/product-category\//, "").replace(/\/$/, ""),
        name: page.title,
      });
    }
  }
}

const categoryNameBySlug = new Map();
for (const href of categoryByPath.keys()) {
  const slug = href.replace(/^\/product-category\//, "").replace(/\/$/, "");
  categoryNameBySlug.set(slug, categoryByPath.get(href));
}

function classifyProduct(name) {
  const value = name.toLowerCase();
  const has = (needle) => value.includes(needle);
  if (has("weber") || has("وبر")) return "weber-gearless-engine";
  if (has("primat") || has("پریمات")) return "primat";
  if (has("tron5") || has("ترون 5") || has("ترون5")) return "tron5";
  if (has("mega drive") || has("megadrive")) {
    if (has("13 نفره")) return "13-megadrive";
    if (has("15 نفره")) return "megadrive-15";
    if (has("6 نفره")) return "megadrive-6";
    if (has("8 نفره")) return "megadrive-8";
    return "mega-drive";
  }
  if (has("mck") || has("tron") || has("ترون")) return "tron3";
  if (has("نجات اضطراری")) return "emergency-rescue-system";
  if (has("تابلو فرمان")) return "elevator-control-panel";
  if (has("ریویزیون")) return "accessories";
  if (has("کنترل مقصد")) return "destination-control-system";
  if (has("هیدرولیک")) return "hydraulic";
  if (has("نمایشگر") || has("نمراتور") || has("lcd")) return "key-and-display";
  if (has("سردری")) return "sardari";
  if (has("شستی") || has("شاستی") || has("شاسی")) return "shasti-ehzar";
  if (has("کلید")) return "key-and-display";
  if (has("گیربکس")) return "gearbox";
  if (has("درب")) return "door";
  if (has("ریل")) return "rail";
  if (has("سیم بکسل")) return "tow-wire";
  if (has("فلکه")) return "square";
  return null;
}

const pageByPath = new Map(pages.map((page) => [page.path, page]));
const seenProducts = new Set();
for (const url of urls) {
  const decodedPath = pathOf(url);
  if (!/^\/product\/.+\/$/.test(decodedPath)) continue;
  const slug = decodedPath.replace(/^\/product\//, "").replace(/\/$/, "");
  if (!slug || seenProducts.has(slug)) continue;
  seenProducts.add(slug);
  const page = pageByPath.get(decodedPath) ?? null;
  const name = page?.title || decodeURIComponent(slug).replace(/-/g, " ");
  let cat = categoryByProduct.get(slug) ?? null;
  if (!cat) {
    const guessed = classifyProduct(name);
    if (guessed) cat = { slug: guessed, name: categoryNameBySlug.get(guessed) ?? guessed };
  }
  insertProduct.run(
    slug,
    name,
    decodedPath,
    cat?.slug ?? null,
    cat?.name ?? null,
    page?.description || page?.paragraphs?.[0] || "",
    page?.images?.[0]?.src ?? null,
    page?.prices?.[0] ?? null,
    JSON.stringify((page?.headings ?? []).filter((heading) => heading.level >= 2).slice(0, 12)),
  );
}

const seenPosts = new Set();
for (const url of urls) {
  const decodedPath = pathOf(url);
  if (!/^\/blog\/.+\/$/.test(decodedPath)) continue;
  const slug = decodedPath.replace(/^\/blog\//, "").replace(/\/$/, "");
  if (!slug || seenPosts.has(slug)) continue;
  seenPosts.add(slug);
  const page = pageByPath.get(decodedPath) ?? null;
  insertPost.run(
    slug,
    page?.title || decodeURIComponent(slug).replace(/-/g, " "),
    decodedPath,
    page?.description || page?.paragraphs?.[0] || "",
    page?.paragraphs?.length ? page.paragraphs.join("\n\n") : "",
    page?.images?.[0]?.src ?? null,
  );
}

for (const [key, value] of CONTACTS) insertContact.run(key, value);
db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)").run("crawled_at", crawl.crawledAt ?? "");
db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)").run("source", crawl.source ?? "live");
db.exec("COMMIT");
db.close();

const productCount = seenProducts.size;
const postCount = seenPosts.size;
console.log(
  `DB built: ${DB_FILE}\n  pages=${allPages.length} (crawled=${pages.length}, placeholders=${allPages.length - pages.length})\n  categories=${categoryByPath.size} products=${productCount} posts=${postCount} menu=${MENU_GROUPS.length}`,
);