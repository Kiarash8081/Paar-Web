import type { Metadata } from "next";
import { ProfilePageContent } from "@/features/dashboard/components/profile-page-content";

export const metadata: Metadata = {
  title: "پروفایل",
  description: "نمای نمونه پروفایل کاربر در پنل.",
};

export default function ProfilePage() {
  return <ProfilePageContent />;
}
