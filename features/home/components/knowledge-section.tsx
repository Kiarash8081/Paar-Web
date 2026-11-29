"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

export function KnowledgeSection() {
  const { dictionary, dir, t } = useLocale();
  const home = dictionary.home;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="knowledge-heading"
      className="container py-10 md:py-16"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border/80 bg-card p-5 transition-all duration-700 ease-out sm:p-8 md:p-10",
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-3 text-xs font-semibold text-brand">
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            {home.knowledgeEyebrow}
          </p>
          <p className="rounded-full border border-brand/25 bg-brand/5 px-3.5 py-1 text-[11px] font-bold tracking-wide text-brand">
            {t("home.knowledgeCompanyLabel")}
          </p>
        </div>

        <div
          className={cn(
            "mt-5 transition-all duration-700 delay-100 ease-out",
            visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <h2
            id="knowledge-heading"
            className="max-w-3xl text-2xl font-bold leading-[1.35] tracking-tight md:text-4xl md:leading-[1.25]"
          >
            {home.knowledgeTitle}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
            {home.knowledgeDescription}
          </p>

          <div className="mt-6 rounded-xl border border-border/80 bg-background p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                  Knowledge-Based
                </p>
                <p className="mt-1 text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                  {t("home.knowledgeCompanyLabel")}
                </p>
                <p className="mt-1 max-w-md text-[12px] leading-6 text-muted-foreground">
                  {home.knowledgePoints[0]?.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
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
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition-transform hover:scale-[1.02] hover:bg-brand/90"
            >
              {home.knowledgeCta}
              <NextIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/product"
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-transparent px-5 py-2.5 text-sm font-medium transition-colors hover:border-brand/40 hover:text-brand"
            >
              {home.knowledgeMoreCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
