import type { Metadata } from "next";
import { DashboardPageContent } from "@/features/dashboard/components/dashboard-page-content";

export const metadata: Metadata = {
  title: "داشبورد",
  description: "نمای کلی نمونه از درخواست‌ها و وضعیت حساب در پنل کاربری.",
};

export default function DashboardPage() {
  return <DashboardPageContent />;
}
