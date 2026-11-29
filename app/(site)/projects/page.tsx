import type { Metadata } from "next";
import { ProjectsPageContent } from "@/features/projects/components/projects-page-content";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "پروژه‌های منتخب",
  description:
    "پروژه‌های منتخب پار صنعت صعود: صیاد شیرازی ۲، پالادیوم، هدیش مال، هتل سینور، آرتمیس چیتگر و هتل پالاس کیش.",
  alternates: { canonical: "/projects" },
  openGraph: pageOpenGraph({
    title: "پروژه‌های منتخب پار صنعت صعود",
    description: "نمونه‌هایی از پروژه‌های مسکونی، تجاری و اقامتی پار صنعت صعود.",
    path: "/projects",
  }),
};

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
