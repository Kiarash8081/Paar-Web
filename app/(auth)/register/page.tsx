import type { Metadata } from "next";
import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata: Metadata = {
  title: "ثبت‌نام",
  description: "صفحه ثبت‌نام نمایشی. هیچ حساب کاربری یا رمز عبوری ذخیره نمی‌شود.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return <RegisterForm />;
}
