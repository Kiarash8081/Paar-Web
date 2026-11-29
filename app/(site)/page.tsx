import type { Metadata } from "next";
import { HeroSection } from "@/features/home/components/hero-section";
import { SolutionsSection } from "@/features/home/components/solutions-section";
import { AboutSection } from "@/features/home/components/about-section";
import { ProjectsSection } from "@/features/home/components/projects-section";
import { ServiceSection } from "@/features/home/components/service-section";
import { CtaSection } from "@/components/shared/cta-section";
import { pageOpenGraph } from "@/lib/seo";

const homeDescription =
  "پار صنعت صعود، عضو گروه صنعتی پار؛ طراحی، تولید و اجرای آسانسور کامل برای ساختمان‌های مسکونی، تجاری و اقامتی. پروژه صیاد شیرازی ۲، تهران.";

export const metadata: Metadata = {
  title: { absolute: "پار صنعت صعود | آسانسور کامل" },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph({
    title: "پار صنعت صعود | آسانسور کامل",
    description: homeDescription,
    path: "/",
  }),
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SolutionsSection />
      <AboutSection />
      <ProjectsSection />
      <ServiceSection />
      <CtaSection />
    </>
  );
}
