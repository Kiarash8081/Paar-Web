import type { ProductRow } from "@/lib/db";
import { artForCategory, PRODUCT_DESCENDANTS, PRODUCT_FAMILIES } from "@/lib/catalog-data";

export { artForCategory, PRODUCT_DESCENDANTS, PRODUCT_FAMILIES };

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function faDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
}

export function faDecimal(value: string | number): string {
  return faDigits(value).replace(/\./g, "٫");
}

export function normalizeHref(href: string): string {
  if (!href) return href;
  const [base, suffix] = href.split(/(?=[?#])/);
  if (base.length > 1 && base.endsWith("/")) return `${base.slice(0, -1)}${suffix ?? ""}`;
  return href;
}

export function categoryTotal(counts: Record<string, number>, slug: string): number {
  return [slug, ...(PRODUCT_DESCENDANTS[slug] ?? [])].reduce((total, item) => total + (counts[item] ?? 0), 0);
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductView {
  title: string;
  detail: string | null;
  specs: ProductSpec[];
  chips: string[];
}

const DRIVE_NAMES: Record<string, string> = {
  gefran: "Gefran",
  jefran: "Gefran",
  jafran: "Gefran",
  hpmont: "HPMont",
  monarch: "Monarch",
};

function cleanPersianName(raw: string): string {
  return raw
    .replace(/\s+/g, " ")
    .replace(/\s+2$/, "")
    .replace(/[،,]+$/, "")
    .replace(/اسانسور/g, "آسانسور")
    .replace(/\blcd\b/gi, "LCD")
    .replace(/\bmrl\b/gi, "MRL")
    .replace(/\bbst\b/gi, "BST")
    .replace(/\beru\b/gi, "ERU")
    .replace(/\btron\b/gi, "TRON")
    .trim();
}

function parseSpeed(raw: string): string | null {
  const split = raw.match(/(\d+)\s+(\d{1,2})\s*m\s*s/i);
  if (split) return `${split[1]}.${split[2]}`;
  const plain = raw.match(/(\d+(?:\.\d+)?)\s*m\s*s/i);
  return plain ? plain[1] : null;
}

function parseLength(raw: string): string | null {
  const triple = raw.match(/(\d+)\s+(\d+)\s+(\d+)\s*متر/);
  if (triple) return `${triple[1]}.${triple[2]}${triple[3]}`;
  const pair = raw.match(/(\d+)\s+(\d+)\s*متر/);
  return pair ? `${pair[1]}.${pair[2]}` : null;
}

export function formatProduct(product: ProductRow): ProductView {
  const raw = product.name.replace(/\s*[-_]\s*/g, " ").replace(/\s+/g, " ").trim();
  const lower = raw.toLowerCase();
  const category = product.category_slug ?? "";

  const weight = lower.match(/(\d{3,4})\s*kg/)?.[1] ?? null;
  const persons = raw.match(/(\d+)\s*نفره/)?.[1] ?? null;
  const speed = parseSpeed(lower);
  const length = parseLength(raw);
  const voltage = lower.match(/(\d{3})\s*v/)?.[1] ?? null;
  const driveKey = lower.match(/\b(gefran|jefran|jafran|hpmont|monarch)\b/)?.[1] ?? null;
  const drive = driveKey ? (DRIVE_NAMES[driveKey] ?? driveKey) : null;
  const phase = /سه\s*فاز|سه‌فاز/.test(raw) ? "سه‌فاز" : /تک\s*فاز|تکفاز/.test(raw) ? "تک‌فاز" : null;
  const controller = lower.match(/\bmck\s?(\d{3})/)?.[1] ?? null;
  const weberModel = lower.match(/weber\s?(\d{2,3})/)?.[1] ?? null;

  let title: string;
  let model: string | null = null;

  if (lower.includes("weber")) {
    model = `Weber${weberModel ? ` ${weberModel}` : ""}`;
    title = `گیرلس وبر${weberModel ? ` ${faDigits(weberModel)}` : ""}`;
  } else if (lower.includes("تابلو فرمان")) {
    title = cleanPersianName(raw);
  } else if (controller || /tron|ترون/.test(lower) || category === "tron3") {
    if (category === "tron5" || /tron\s?5/.test(lower)) {
      model = "TRON5";
      title = "گیرلس TRON5";
    } else if (category === "primat" || /پریمات/.test(raw)) {
      model = controller ? `MCK${controller} · PRIMAT` : "PRIMAT";
      title = "گیرلس پریمات";
    } else {
      model = controller ? `MCK${controller}` : "TRON3";
      title = "گیرلس TRON3";
    }
  } else if (/megadrive|mega\s?drive/.test(lower) || category.includes("megadrive") || category === "nim-pack") {
    model = "Mega Drive";
    title = persons ? `نیم‌پک مگادرایو ${faDigits(persons)} نفره` : "نیم‌پک مگادرایو";
  } else {
    title = cleanPersianName(raw) || "محصول پارلیفت";
  }

  const chips: string[] = [];
  if (weight) {
    if (title.startsWith("گیرلس")) {
      title = `${title} ${faDigits(weight)} کیلوگرم`;
    } else {
      chips.push(`${faDigits(weight)} کیلوگرم`);
    }
  }
  if (speed) chips.push(`${faDecimal(speed)} متر/ثانیه`);
  if (length) chips.push(`${faDecimal(length)} متر`);
  if (phase) chips.push(phase);
  if (drive) chips.push(`درایو ${drive}`);
  else if (voltage) chips.push(`${faDigits(voltage)} ولت`);

  const specs: ProductSpec[] = [];
  if (model) specs.push({ label: "مدل", value: model });
  if (persons) specs.push({ label: "ظرفیت کابین", value: `${faDigits(persons)} نفر` });
  if (weight) specs.push({ label: "ظرفیت بار", value: `${faDigits(weight)} کیلوگرم` });
  if (speed) specs.push({ label: "سرعت", value: `${faDecimal(speed)} متر بر ثانیه` });
  if (length) specs.push({ label: "طول", value: `${faDecimal(length)} متر` });
  if (phase) specs.push({ label: "برق ورودی", value: phase });
  if (voltage) specs.push({ label: "ولتاژ", value: `${faDigits(voltage)} ولت` });
  if (drive) specs.push({ label: "درایو", value: drive });

  const detailParts = [phase, drive ? `درایو ${drive}` : null, voltage ? `${faDigits(voltage)} ولت` : null].filter(
    (part): part is string => Boolean(part),
  );

  return {
    title,
    detail: detailParts.length ? detailParts.join(" · ") : null,
    specs,
    chips,
  };
}

export function dedupeProducts(products: ProductRow[]): ProductRow[] {
  const seen = new Set<string>();
  return products.filter((product) => {
    const key = `${product.category_slug ?? ""}|${product.name.replace(/\s+/g, " ").trim().replace(/\s+2$/, "")}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}