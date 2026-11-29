import type { Metadata } from "next";
import { AboutPageContent } from "@/features/about/components/about-page-content";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "درباره ما",
  description:
    "پار صنعت صعود؛ شرکت دانش‌بنیان فعال از سال ۱۳۷۰ در طراحی و تولید سیستم کنترل آسانسور، تابلو فرمان، سیستم اضطراری ERU و راهکارهای هوشمند حرکت.",
  alternates: { canonical: "/about" },
  openGraph: pageOpenGraph({
    title: "درباره پارلیفت | شرکت دانش‌بنیان سیستم کنترل آسانسور",
    description:
      "از سال ۱۳۷۰ در طراحی و تولید تابلو فرمان، درایو، موتور گیرلس و سیستم اضطراری ERU؛ شرکت دانش‌بنیان پار صنعت صعود.",
    path: "/about",
  }),
};

export default function AboutPage() {
  return <AboutPageContent />;
}
