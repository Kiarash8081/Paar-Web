export const locales = ["fa", "en", "ar", "zh"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fa";

export const localeDirections: Record<Locale, "rtl" | "ltr"> = {
  fa: "rtl",
  ar: "rtl",
  en: "ltr",
  zh: "ltr",
};

export const localeNames: Record<Locale, string> = {
  fa: "فارسی",
  en: "English",
  ar: "العربية",
  zh: "中文",
};

export const localeShortNames: Record<Locale, string> = {
  fa: "FA",
  en: "EN",
  ar: "AR",
  zh: "ZH",
};

export function isLocale(value: string | undefined | null): value is Locale {
  return Boolean(value) && locales.includes(value as Locale);
}
