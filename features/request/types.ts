/**
 * فایل انتخاب‌شده فقط برای پیش‌نمایش محلی نگه داشته می‌شود.
 * در این مرحله هیچ آپلودی به سرور انجام نمی‌شود.
 */
export interface LocalAttachment {
  file: File;
  previewUrl: string;
}
