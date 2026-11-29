import type { Board, BoardSpec } from "@/features/catalog/types";

/**
 * تمام داده‌های این فایل نمایشی (Mock) هستند و هیچ محصول، برند یا مشخصات
 * واقعی را توصیف نمی‌کنند. در نسخه نهایی با API واقعی جایگزین می‌شود.
 */

const commonSpecs = (voltage: string, floors: string): BoardSpec[] => [
  { label: "ولتاژ تغذیه (نمونه)", value: voltage },
  { label: "تعداد طبقات پشتیبانی‌شده (نمونه)", value: floors },
  { label: "پروتکل ارتباطی (نمونه)", value: "سریال / CAN نمونه" },
  { label: "دمای کارکرد (نمونه)", value: "منفی ۱۰ تا ۵۰ درجه" },
  { label: "گارانتی", value: "شرایط پس از بررسی" },
  { label: "کشور ساخت", value: "نامشخص (نمونه)" },
];

export const mockBoards: Board[] = [
  {
    id: "board-1",
    name: "برد کنترل نمونه آلفا",
    brand: "برند نمونه آ",
    partNumber: "PN-1001",
    type: "control",
    compatibility: ["passenger", "freight"],
    stock: "available",
    description:
      "توضیح نمونه برای نمایش رابط کاربری. این برد آزمایشی است و مشخصات آن واقعی نیست.",
    features: ["ورودی‌های نمونه برای سنسورها", "پشتیبانی از دو حالت کار نمونه", "تنظیمات آزمایشی از طریق پنل"],
    specs: commonSpecs("۲۲۰ ولت متناوب (نمونه)", "تا ۸ طبقه (نمونه)"),
  },
  {
    id: "board-2",
    name: "برد کنترل نمونه بتا",
    brand: "برند نمونه ب",
    partNumber: "PN-1002",
    type: "control",
    compatibility: ["universal"],
    stock: "limited",
    description: "محتوای Placeholder برای کارت محصول؛ هیچ مشخصات واقعی در این صفحه وجود ندارد.",
    features: ["سازگاری عمومی نمونه", "قابلیت نصب آزمایشی", "دفترچه نمونه"],
    specs: commonSpecs("۲۲۰ ولت متناوب (نمونه)", "تا ۱۲ طبقه (نمونه)"),
  },
  {
    id: "board-3",
    name: "درایو نمونه دلتا",
    brand: "برند نمونه آ",
    partNumber: "PN-2001",
    type: "drive",
    compatibility: ["passenger"],
    stock: "available",
    description: "توضیح Mock برای نمایش چیدمان صفحه جزئیات محصول و وضعیت موجودی.",
    features: ["کنترل نرم حرکت (نمونه)", "ورودی رمزگذار نمونه", "تنظیمات کارخانه‌ای نمونه"],
    specs: commonSpecs("۳۸۰ ولت سه‌فاز (نمونه)", "تا ۱۶ طبقه (نمونه)"),
  },
  {
    id: "board-4",
    name: "برد ارتباطی نمونه گاما",
    brand: "برند نمونه پ",
    partNumber: "PN-3001",
    type: "communication",
    compatibility: ["universal"],
    stock: "unknown",
    description: "این متن صرفاً برای پرکردن فضای رابط کاربری است و اطلاعات فنی واقعی ندارد.",
    features: ["درگاه سریال نمونه", "نصب روی ریل نمونه", "چراغ وضعیت نمونه"],
    specs: commonSpecs("۲۴ ولت مستقیم (نمونه)", "بدون محدودیت طبقه (نمونه)"),
  },
  {
    id: "board-5",
    name: "برد نمایشگر نمونه سیگما",
    brand: "برند نمونه ب",
    partNumber: "PN-4001",
    type: "display",
    compatibility: ["passenger"],
    stock: "available",
    description: "نمونه رابط کاربری برای نمایش برد نمایشگر؛ بدون ادعای فنی یا قیمت واقعی.",
    features: ["نمایشگر آزمایشی هفت‌سگمنت", "قاب نصب نمونه", "کابل نمونه"],
    specs: commonSpecs("۱۲ ولت مستقیم (نمونه)", "تا ۸ طبقه (نمونه)"),
  },
  {
    id: "board-6",
    name: "برد کنترل نمونه اپسیلون",
    brand: "برند نمونه پ",
    partNumber: "PN-1003",
    type: "control",
    compatibility: ["freight"],
    stock: "limited",
    description: "داده نمونه برای مرتب‌سازی و فیلتر کاتالوگ در مرحله طراحی رابط کاربری.",
    features: ["حالت باری نمونه", "ورودی اضافه نمونه", "تنظیمات دستی نمونه"],
    specs: commonSpecs("۲۲۰ ولت متناوب (نمونه)", "تا ۶ طبقه (نمونه)"),
  },
  {
    id: "board-7",
    name: "درایو نمونه زتا",
    brand: "برند نمونه ب",
    partNumber: "PN-2002",
    type: "drive",
    compatibility: ["universal"],
    stock: "available",
    description: "کارت محصول نمونه؛ برای جایگزینی با داده واقعی در فاز بعدی آماده است.",
    features: ["راه‌اندازی سریع نمونه", "حفاظت اضافه‌بار نمونه", "خروجی نمونه"],
    specs: commonSpecs("۳۸۰ ولت سه‌فاز (نمونه)", "تا ۲۰ طبقه (نمونه)"),
  },
  {
    id: "board-8",
    name: "برد ارتباطی نمونه اتا",
    brand: "برند نمونه آ",
    partNumber: "PN-3002",
    type: "communication",
    compatibility: ["passenger"],
    stock: "unknown",
    description: "نمایشی برای بررسی رفتار Empty/Loading/Error در صفحه جزئیات و کاتالوگ.",
    features: ["پورت ارتباطی نمونه", "نصب داخل تابلو نمونه", "راهنمای نمونه"],
    specs: commonSpecs("۲۴ ولت مستقیم (نمونه)", "بدون محدودیت طبقه (نمونه)"),
  },
  {
    id: "board-9",
    name: "برد نمایشگر نمونه تتا",
    brand: "برند نمونه پ",
    partNumber: "PN-4002",
    type: "display",
    compatibility: ["universal"],
    stock: "available",
    description: "داده آزمایشی برای صفحه‌بندی، مرتب‌سازی و فیلترهای محلی کاتالوگ.",
    features: ["نمایشگر نمونه", "قاب نصب نمونه", "شدت نور آزمایشی"],
    specs: commonSpecs("۱۲ ولت مستقیم (نمونه)", "تا ۱۰ طبقه (نمونه)"),
  },
];

export const boardBrands = Array.from(new Set(mockBoards.map((board) => board.brand)));

export function getBoardById(id: string): Board | undefined {
  return mockBoards.find((board) => board.id === id);
}

export function getSimilarBoards(board: Board, limit = 3): Board[] {
  return mockBoards
    .filter((item) => item.id !== board.id)
    .sort((a, b) => {
      const aScore = (a.brand === board.brand ? 2 : 0) + (a.type === board.type ? 1 : 0);
      const bScore = (b.brand === board.brand ? 2 : 0) + (b.type === board.type ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}
