import type { Metadata } from "next";
import { ComplexesPageContent } from "@/features/dashboard/components/complexes-page-content";

export const metadata: Metadata = {
  title: "مجتمع‌ها",
  description: "فهرست نمونه مجتمع‌های ثبت‌شده در پنل کاربری.",
};

export default function ComplexesPage() {
  return <ComplexesPageContent />;
}
