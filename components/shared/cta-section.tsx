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
      <div className="relative overflow-hidden rounded-xl bg-primary px-5 py-9 ring-1 ring-inset ring-white/10 sm:px-6 sm:py-10 md:px-12 md:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-invert [mask-image:radial-gradient(ellipse_90%_90%_at_100%_0%,black,transparent_72%)]"
        />
        <BorderBeam duration={18} size={170} />
        <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-center md:gap-8">
          <div className="max-w-xl space-y-3">
            <h2
              id="cta-heading"
              className="text-[1.4rem] font-bold leading-snug tracking-tight text-white sm:text-2xl md:text-3xl"
            >
              {title ?? t("home.ctaTitle")}
            </h2>
            <p className="text-[15px] leading-7 text-slate-300 sm:text-sm">
              {description ?? t("home.ctaDescription")}
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild variant="brand" size="lg" className="w-full sm:w-auto">
              <Link href="/contact-us">{t("home.ctaRequest")}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              <Link href="/product">{t("home.ctaProducts")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
