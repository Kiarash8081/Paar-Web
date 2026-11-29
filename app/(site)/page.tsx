import type { Metadata } from "next";
import { HeroSection } from "@/features/home/components/hero-section";
import { CompatibilityMarquee } from "@/features/home/components/compatibility-marquee";
import { AboutSection } from "@/features/home/components/about-section";
import { KnowledgeSection } from "@/features/home/components/knowledge-section";
import { CapabilitiesSection } from "@/features/home/components/capabilities-section";
import { ProductsSection } from "@/features/home/components/products-section";
import { CategoryIndex } from "@/features/home/components/category-index";
import { DifferentiatorsSection } from "@/features/home/components/differentiators-section";
import { ProcessSection } from "@/features/home/components/process-section";
import { CommitmentsSection } from "@/features/home/components/commitments-section";
import { CtaSection } from "@/components/shared/cta-section";
import { pageOpenGraph } from "@/lib/seo";

const homeDescription =
  "شرکت دانش‌بنیان پارلیفت؛ طراحی و تولید تابلو فرمان، موتور، درایو و سیستم‌های کنترل آسانسور با مهندسی داخلی، استاندارد EN 81، تکنولوژی سبز و پشتیبانی سراسری ۲۴ ساعته.";

export const metadata: Metadata = {
  title: { absolute: "پارلیفت | سیستم کنترل آسانسور دانش‌بنیان" },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph({
    title: "پارلیفت | سیستم کنترل آسانسور دانش‌بنیان",
    description:
      "از تابلو فرمان و درایو تا گیرلس و نیم‌پک؛ محصولات دانش‌بنیان پارلیفت با طراحی، آزمون و پشتیبانی در ایران.",
    path: "/",
  }),
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div id="home-content">
        <CompatibilityMarquee />
        <AboutSection />
        <KnowledgeSection />
        <CapabilitiesSection />
        <ProductsSection />
        <CategoryIndex />
        <DifferentiatorsSection />
        <ProcessSection />
        <CommitmentsSection />
        <CtaSection />
      </div>
    </>
  );
}