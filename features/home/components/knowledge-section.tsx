"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { asset } from "@/lib/asset";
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
      { threshold: 0.22 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="knowledge-heading"
      className="container py-14 md:py-20"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border/80 bg-card transition-all duration-700 ease-out",
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        )}
      >
        <div className="relative grid items-center gap-10 p-6 md:gap-12 md:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
          <div
            className={cn(
              "transition-all duration-700 delay-100 ease-out",
              visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
          >
            <p className="flex items-center gap-3 text-xs font-semibold text-brand">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              {home.knowledgeEyebrow}
            </p>

            <h2
              id="knowledge-heading"
              className="mt-3 text-2xl font-bold leading-[1.35] tracking-tight md:text-4xl md:leading-[1.25]"
            >
              {home.knowledgeTitle}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
              {home.knowledgeDescription}
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {home.knowledgePoints.map((point, index) => (
                <li
                  key={point.title}
                  className={cn(
                    "rounded-xl border border-border/80 bg-background p-4 transition-all duration-500",
                    visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                  )}
                  style={{ transitionDelay: `${180 + index * 90}ms` }}
                >
                  <h3 className="text-[13px] font-bold leading-6">{point.title}</h3>
                  {index === 1 ? (
                    <div className="mt-3 flex flex-col gap-2">
                      {home.relatedSites.map((site) => (
                        <a
                          key={site.href}
                          href={site.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between gap-2 rounded-lg border border-border/70 px-3 py-2 text-xs font-medium transition-colors hover:border-brand/40 hover:text-brand"
                        >
                          <span dir="ltr">{site.href.replace(/^https?:\/\//, "")}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-[12px] leading-6 text-muted-foreground">{point.description}</p>
                  )}
                </li>
              ))}
            </ul>

            <div
              className={cn(
                "mt-8 flex flex-wrap items-center gap-3 transition-all duration-700 delay-500 ease-out",
                visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              )}
            >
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

          <div
            className={cn(
              "relative mx-auto flex flex-col items-center text-center transition-all duration-700 delay-200 ease-out",
              visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-5 scale-95 opacity-0",
            )}
          >
            <div className="flex h-44 w-44 items-center justify-center rounded-full border border-border/80 bg-background md:h-52 md:w-52">
              <Image
                src={asset("/brand/brain-icon.png")}
                alt={t("home.knowledgeCompanyLabel")}
                width={160}
                height={160}
                className="h-28 w-28 object-contain md:h-32 md:w-32"
              />
            </div>
            <p className="mt-4 max-w-[14rem] text-sm font-semibold leading-6 text-foreground">
              {t("home.knowledgeCompanyLabel")}
            </p>
            <p className="mt-1 text-[11px] tracking-wide text-muted-foreground">Knowledge-Based</p>
          </div>
        </div>
      </div>
    </section>
  );
}
