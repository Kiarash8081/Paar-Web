import { asset } from "@/lib/asset";

export const CATEGORY_ART = {
  motor: "/media/paarlift/cache/7fec85475354.png",
  panel: "/media/paarlift/cache/85d703e4d2a5.png",
  keypad: "/media/paarlift/cache/e7264ad34a33.png",
  rail: "/media/paarlift/cache/88bd028b3971.png",
  green: "/media/paarlift/cache/fd89a82dc36a.png",
} as const;

const ART_BY_CATEGORY: Record<string, keyof typeof CATEGORY_ART> = {
  "elevator-control-panel": "keypad",
  vvvf: "keypad",
  "destination-control-system": "keypad",
  "emergency-rescue-system": "green",
  "gearless-engine": "motor",
  tron3: "motor",
  tron5: "motor",
  primat: "motor",
  "weber-gearless-engine": "motor",
  weber: "motor",
  "weber-6": "motor",
  "weber-8": "motor",
  gearbox: "motor",
  hydraulic: "motor",
  "mega-drive": "motor",
  megadrive: "motor",
  "13-megadrive": "motor",
  "megadrive-15": "motor",
  "megadrive-6": "motor",
  "megadrive-8": "motor",
  "nim-pack": "motor",
  "shasti-ehzar": "panel",
  "inside-panel": "panel",
  "server-panel": "panel",
  "floor-panel": "panel",
  sardari: "panel",
  "key-and-display": "keypad",
  accessories: "panel",
  "mechanical-parts": "rail",
  door: "rail",
  rail: "rail",
  "tow-wire": "rail",
  square: "rail",
  import: "rail",
  imported: "rail",
  "ziehl-abegg": "motor",
  productive: "rail",
};

export function artForCategory(slug?: string | null): string {
  return asset(CATEGORY_ART[ART_BY_CATEGORY[slug ?? ""] ?? "motor"]);
}

export const PRODUCT_DESCENDANTS: Record<string, string[]> = {
  vvvf: ["tron3", "primat"],
  "gearless-engine": ["tron3", "tron5", "primat", "weber-gearless-engine"],
  "mega-drive": ["megadrive", "13-megadrive", "megadrive-15", "megadrive-6", "megadrive-8"],
  megadrive: ["13-megadrive", "megadrive-15", "megadrive-6", "megadrive-8"],
  weber: ["weber-6", "weber-8"],
  "nim-pack": ["megadrive", "13-megadrive", "megadrive-15", "megadrive-6", "megadrive-8"],
  "mechanical-parts": ["door", "rail", "tow-wire", "square"],
};

export const PRODUCT_FAMILIES: {
  slug: string;
  title: string;
  description: string;
  art: string;
  categories: string[];
}[] = [
  {
    slug: "control",
    title: "تابلو فرمان و کنترل",
    description: "تابلوهای فرمان، درایو و سیستم‌های کنترل هوشمند کابین.",
    art: CATEGORY_ART.keypad,
    categories: ["elevator-control-panel", "vvvf", "destination-control-system", "emergency-rescue-system"],
  },
  {
    slug: "drive",
    title: "موتور گیرلس و محرکه",
    description: "گیرلس‌های TRON، وبر و پریمات همراه با گیربکس و سیستم هیدرولیک.",
    art: CATEGORY_ART.motor,
    categories: ["gearless-engine", "tron3", "tron5", "primat", "weber-gearless-engine", "gearbox", "hydraulic"],
  },
  {
    slug: "pack",
    title: "نیم‌پک و پکیج کامل",
    description: "پکیج‌های آماده نصب مگادرایو برای ظرفیت‌های ۶ تا ۱۵ نفر.",
    art: CATEGORY_ART.motor,
    categories: ["nim-pack", "megadrive", "13-megadrive", "megadrive-15", "megadrive-6", "megadrive-8"],
  },
  {
    slug: "panel",
    title: "پنل، شستی و نمایشگر",
    description: "شستی‌های کابین و طبقات، سردری، نمایشگر و نمراتور.",
    art: CATEGORY_ART.panel,
    categories: ["shasti-ehzar", "inside-panel", "server-panel", "floor-panel", "sardari", "key-and-display"],
  },
  {
    slug: "parts",
    title: "قطعات مکانیکال و تجهیزات",
    description: "ریل، درب، سیم بکسل، فلکه و تجهیزات جانبی آسانسور.",
    art: CATEGORY_ART.rail,
    categories: [
      "mechanical-parts",
      "door",
      "rail",
      "tow-wire",
      "square",
      "accessories",
      "import",
      "productive",
      "ziehl-abegg",
    ],
  },
];