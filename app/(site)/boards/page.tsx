import type { Metadata } from "next";
import { BoardsPageContent } from "@/features/catalog/components/boards-page-content";

export const metadata: Metadata = {
  title: "کاتالوگ بردها",
  description:
    "کاتالوگ نمونه بردهای آسانسور با جستجو، فیلتر و مرتب‌سازی محلی. داده‌های این صفحه نمایشی هستند.",
};

export default function BoardsPage() {
  return <BoardsPageContent />;
}
