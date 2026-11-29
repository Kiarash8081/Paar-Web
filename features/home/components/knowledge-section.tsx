"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useLocale } from "@/lib/i18n/provider";

export function KnowledgeSection() {
  const { dictionary, dir, t } = useLocale();
  const home = dictionary.home;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section aria-labelledby="knowledge-heading" className="container py-10 md:py-14">
      <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-8">
        <p className="flex items-center gap-3 text-xs font-semibold text-brand">
          <span className="h-px w-8 bg-brand" aria-hidden="true" />
          {home.knowledgeEyebrow}
        </p>

        <h2
          id="knowledge-heading"
          className="mt-3 max-w-3xl text-2xl font-bold leading-[1.35] tracking-tight md:text-3xl"
        >
          {home.knowledgeTitle}
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
          {home.knowledgeDescription}
        </p>

        <p className="mt-4 text-sm font-medium text-foreground">
          {t("home.knowledgeBadge")}
          <span className="mx-2 text-border">·</span>
          <span className="text-muted-foreground">{home.knowledgePoints[0]?.description}</span>
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {home.relatedSites.map((site) => (
            <a
              key={site.href}
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 px-3 py-2 text-xs font-medium transition-colors hover:border-brand/40 hover:text-brand"
            >
              <span dir="ltr">{site.href.replace(/^https?:\/\//, "")}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/about-us"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90"
          >
            {home.knowledgeCta}
            <NextIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/product"
            className="inline-flex items-center gap-2 rounded-full border border-border/80 px-5 py-2.5 text-sm font-medium transition-colors hover:border-brand/40 hover:text-brand"
          >
            {home.knowledgeMoreCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
