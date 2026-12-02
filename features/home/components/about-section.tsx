"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale } from "@/lib/i18n/provider";

export function AboutSection() {
  const { dictionary, dir } = useLocale();
  const stage = dictionary.home.stage;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section aria-labelledby="about-heading" className="bg-[#f3efe8] text-slate-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="container max-w-3xl py-14 md:py-28">
        <div>
          <p className="text-[13px] font-semibold tracking-wide text-brand sm:text-xs">
            {stage.aboutEyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-4 max-w-xl text-[1.85rem] font-semibold leading-[1.35] tracking-tight sm:mt-5 sm:text-4xl md:text-5xl md:leading-[1.25]"
          >
            {stage.aboutTitle}
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] leading-8 text-slate-700 dark:text-zinc-300 sm:mt-8 sm:text-base sm:leading-9">
            {stage.aboutLead}
          </p>
          <p className="mt-4 max-w-2xl text-[15px] leading-8 text-slate-600 dark:text-zinc-400 sm:text-sm">
            {stage.aboutBody}
          </p>
          <Link
            href="/about-us"
            className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold underline decoration-brand decoration-2 underline-offset-8 sm:mt-8 sm:text-sm"
          >
            {stage.aboutLink}
            <NextIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
