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
      <div className="container max-w-3xl py-20 md:py-28">
        <div>
          <p className="text-xs font-semibold tracking-wide text-brand">{stage.aboutEyebrow}</p>
          <h2
            id="about-heading"
            className="mt-5 max-w-xl text-4xl font-semibold leading-[1.25] tracking-tight md:text-5xl"
          >
            {stage.aboutTitle}
          </h2>
          <p className="mt-8 max-w-2xl text-base leading-9 text-slate-700 dark:text-zinc-300">{stage.aboutLead}</p>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-600 dark:text-zinc-400">{stage.aboutBody}</p>
          <Link
            href="/about-us"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold underline decoration-brand decoration-2 underline-offset-8"
          >
            {stage.aboutLink}
            <NextIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
