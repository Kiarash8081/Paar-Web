"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { asset } from "@/lib/asset";
import { solutionMedia } from "@/lib/showcase";
import { useLocale } from "@/lib/i18n/provider";

export function SolutionsSection() {
  const { dictionary, dir } = useLocale();
  const stage = dictionary.home.stage;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section aria-labelledby="solutions-heading" className="bg-background">
      <div className="container py-12 md:py-20">
        <p className="text-[13px] font-semibold tracking-wide text-brand sm:text-xs">
          {stage.solutionsEyebrow}
        </p>
        <h2
          id="solutions-heading"
          className="mt-3 max-w-xl text-[1.75rem] font-semibold leading-snug tracking-tight sm:text-3xl md:text-4xl"
        >
          {stage.solutionsTitle}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        {stage.solutions.map((item, index) => {
          const media = solutionMedia[index];
          if (!media) return null;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group relative isolate flex min-h-[22rem] items-end overflow-hidden bg-slate-900 text-white sm:min-h-[26rem] md:min-h-[28rem]"
            >
              <Image
                src={asset(media.image)}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/10 sm:via-slate-950/20 sm:to-transparent" />
              <div className="relative z-10 max-w-lg p-6 sm:p-8 md:p-12">
                <h3 className="text-xl font-semibold tracking-tight text-shadow-hero sm:text-2xl md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-white/95 text-shadow-hero sm:text-sm md:text-base">
                  {item.text}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium sm:text-sm">
                  {stage.solutionsMore}
                  <NextIcon className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
