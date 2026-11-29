import type { Metadata } from "next";
import { RequestsPageContent } from "@/features/requests/components/requests-page-content";

export const metadata: Metadata = {
  title: "درخواست‌های من",
  description: "فهرست نمونه درخواست‌های بررسی برد با وضعیت و جستجوی محلی.",
};

export default function RequestsPage() {
  return <RequestsPageContent />;
}
