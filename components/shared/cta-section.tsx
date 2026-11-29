"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BorderBeam } from "@/components/ui/border-beam";
import { useLocale } from "@/lib/i18n/provider";

interface CtaSectionProps {
  title?: string;
  description?: string;
}

export function CtaSection({ title, description }: CtaSectionProps) {
  const { t } = useLocale();

  return (
    <section aria-labelledby="cta-heading" className="container py-10 md:py-20">
      <div className="relative overflow-hidden rounded-xl bg-primary px-5 py-8 ring-1 ring-inset ring-white/10 sm:px-6 sm:py-10 md:px-12 md:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-invert [mask-image:radial-gradient(ellipse_90%_90%_at_100%_0%,black,transparent_72%)]"
        />
        <BorderBeam duration={18} size={170} />
        <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl space-y-3">
            <h2 id="cta-heading" className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              {title ?? t("home.ctaTitle")}
            </h2>
            <p className="text-sm leading-7 text-slate-300">{description ?? t("home.ctaDescription")}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="brand" size="lg">
              <Link href="/contact-us">{t("home.ctaRequest")}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/product">{t("home.ctaProducts")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
