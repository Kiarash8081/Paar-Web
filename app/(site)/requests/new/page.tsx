import type { Metadata } from "next";
import { NewRequestPageContent } from "@/features/request/components/new-request-page-content";

export const metadata: Metadata = {
  title: "درخواست بررسی برد",
  description:
    "فرم چند مرحله‌ای نمونه برای ثبت مشخصات مجتمع، تابلو و مشکل برد آسانسور. ثبت درخواست در این نسخه نمایشی است.",
};

export default function NewRequestPage() {
  return <NewRequestPageContent />;
}
