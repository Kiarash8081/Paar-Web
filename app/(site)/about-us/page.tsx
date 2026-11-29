import type { Metadata } from "next";
import { AboutPageContent } from "@/features/about/components/about-page-content";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "درباره شرکت",
  description:
    "پار صنعت صعود، عضو گروه صنعتی پار؛ از طراحی تابلو فرمان در رایانه‌ران آذر تا اجرای آسانسور کامل، با دو سال ضمانت و ده سال خدمات.",
  alternates: { canonical: "/about-us" },
  openGraph: pageOpenGraph({
    title: "درباره پار صنعت صعود",
    description: "داستان گروه پار، کارخانه‌ها، شرکت‌های همکار و مدارک فعالیت.",
    path: "/about-us",
  }),
};

export default function AboutUsPage() {
  return <AboutPageContent />;
}
