import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "ورود",
  description: "صفحه ورود نمایشی به حساب کاربری. هیچ احراز هویتی انجام نمی‌شود.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <LoginForm />;
}
