"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { asset } from "@/lib/asset";
import { useLocale } from "@/lib/i18n/provider";

export function HeroSection() {
  const { dictionary, dir } = useLocale();
  const stage = dictionary.home.stage;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-slate-950 text-white"
    >
      <Image
        src={asset("/media/catalog/sayyad-2.jpg")}
        alt={stage.heroKicker}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_62%]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/40 sm:via-slate-950/25 sm:to-slate-950/45"
        aria-hidden="true"
      />

      <div className="container relative z-10 pb-14 pt-28 sm:pb-20 sm:pt-32">
        <p className="text-[13px] font-medium tracking-wide text-white/80 sm:text-xs">
          {stage.heroKicker}
        </p>
        <h1
          id="hero-heading"
          className="mt-4 max-w-3xl text-[2rem] font-semibold leading-[1.3] tracking-tight sm:text-5xl sm:leading-[1.25] lg:text-6xl lg:leading-[1.15]"
        >
          {stage.heroTitle}
        </h1>
        <p className="mt-5 max-w-xl text-[15px] leading-8 text-white/95 text-shadow-hero sm:text-lg sm:leading-8">
          {stage.heroText}
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-white underline decoration-brand decoration-2 underline-offset-8 transition-opacity hover:opacity-80 sm:text-sm"
          >
            {stage.heroPrimary}
            <NextIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/projects"
            className="text-[15px] font-medium text-white/80 transition-colors hover:text-white sm:text-sm"
          >
            {stage.heroSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
