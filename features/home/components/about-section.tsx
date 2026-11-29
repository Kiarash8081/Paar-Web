"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, BadgeCheck } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLocale } from "@/lib/i18n/provider";

export function AboutSection() {
  const { dictionary, dir, t } = useLocale();
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const home = dictionary.home;

  return (
    <section aria-labelledby="about-heading" className="border-t">
      <div className="container grid gap-10 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            id="about-heading"
            eyebrow={home.aboutEyebrow}
            title={home.aboutTitle}
            description={home.aboutDescription}
          />

          <ul className="mt-8 divide-y border-t">
            {home.aboutHighlights.map((item, index) => (
              <li key={item.title} className="flex gap-4 py-4">
                <span className="mt-0.5 font-mono text-[11px] text-brand">0{index + 1}</span>
                <div>
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href="/about-us"
            className="mt-7 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {home.aboutLink}
            <NextIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-primary p-7 text-white sm:p-9">
          <div
            className="bg-grid-invert pointer-events-none absolute inset-0 opacity-60"
            aria-hidden="true"
          />
          <div className="relative flex items-center justify-between gap-4">
            <Logo tone="dark" />
            <span className="glow-ring inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold text-white">
              <BadgeCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              {t("home.knowledgeBadge")}
            </span>
          </div>

          <div className="relative mt-6 overflow-hidden rounded-xl border border-white/10">
            <Image
              src="/media/paarlift/company.jpg"
              alt="ساختمان مرکزی پار صنعت صعود"
              width={1024}
              height={397}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-28 w-full object-cover sm:h-32"
            />
          </div>

          <div className="relative mt-8">
            <p className="text-xs text-slate-400">{home.aboutSinceLabel}</p>
            <p className="mt-1 text-6xl font-bold tracking-tight sm:text-7xl">
              {home.stats[0]?.value}
            </p>
          </div>

          <div className="relative mt-10 divide-y divide-white/10 border-y border-white/10">
            {home.products.map((product) => (
              <div key={product.name} className="flex items-center justify-between gap-4 py-3">
                <span className="text-base font-semibold text-white">{product.name}</span>
                <span className="text-[11px] text-slate-400">{product.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
