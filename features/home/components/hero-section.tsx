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
        className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-slate-950/45"
        aria-hidden="true"
      />

      <div className="container relative z-10 pb-16 pt-32 sm:pb-20">
        <p className="text-xs font-medium tracking-wide text-white/80">{stage.heroKicker}</p>
        <h1
          id="hero-heading"
          className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.25] tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.15]"
        >
          {stage.heroTitle}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-8 text-white/85 sm:text-lg">{stage.heroText}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-brand decoration-2 underline-offset-8 transition-opacity hover:opacity-80"
          >
            {stage.heroPrimary}
            <NextIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/projects"
            className="text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            {stage.heroSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
