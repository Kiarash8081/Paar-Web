import type { Locale } from "@/lib/i18n/config";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const ARABIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

/**
 * اعداد لاتین را برای نمایش یکدست در رابط فارسی به رقم‌های فارسی تبدیل می‌کند.
 * تاریخ‌ها و آمار Mock از قبل به صورت رشته فارسی نگهداری می‌شوند تا در
 * رندر سرور و کلاینت خروجی یکسان و بدون Hydration Mismatch باشد.
 */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function toArabicDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => ARABIC_DIGITS[Number(digit)] ?? digit);
}

/** ارقام هر زبان: فارسی، عربی و لاتین برای انگلیسی و چینی. */
export function formatNumber(value: string | number, locale: Locale): string {
  if (locale === "fa") return toPersianDigits(value);
  if (locale === "ar") return toArabicDigits(value);
  return String(value);
}
