"use client";

import Link from "next/link";
import { CtaSection } from "@/components/shared/cta-section";
import { useLocale } from "@/lib/i18n/provider";

export function AboutPageContent() {
  const { t, dictionary } = useLocale();
  const about = dictionary.about;

  return (
    <>
      <section className="bg-[#f3efe8] text-slate-900 dark:bg-zinc-950 dark:text-zinc-50">
        <div className="container py-16 md:py-24">
          <nav aria-label={t("common.breadcrumb")} className="text-xs text-slate-500 dark:text-zinc-400">
            <Link href="/" className="hover:text-slate-900 dark:hover:text-white">
              {t("nav.home")}
            </Link>
            <span className="px-2" aria-hidden="true">
              /
            </span>
            <span>{t("nav.about")}</span>
          </nav>
          <p className="mt-10 text-xs font-semibold tracking-wide text-brand">{about.storyTitle}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.25] tracking-tight md:text-6xl">
            {about.lead}
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-slate-700 dark:text-zinc-300 md:text-lg">
            {about.description}
          </p>
        </div>
      </section>

      <div className="container max-w-3xl space-y-6 py-16 text-sm leading-8 text-muted-foreground md:py-20 md:text-base">
        {about.story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <section className="border-t bg-background" aria-labelledby="values-heading">
        <div className="container max-w-3xl py-16 md:py-20">
          <h2 id="values-heading" className="text-2xl font-semibold tracking-tight">
            {about.valuesTitle}
          </h2>
          <p className="mt-4 text-sm leading-8 text-muted-foreground">{about.standardNote}</p>
          <ul className="mt-8 space-y-3 text-sm leading-7">
            {about.values.map((value) => (
              <li key={value.title} className="border-s-2 border-brand ps-4">
                {value.title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
