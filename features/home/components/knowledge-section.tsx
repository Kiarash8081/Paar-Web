"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Cpu, FlaskConical, Waypoints } from "lucide-react";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const pointIcons = [Cpu, FlaskConical, Waypoints];

function KnowledgeBrainMark({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-brand/15 bg-[radial-gradient(circle_at_center,hsl(var(--brand)/0.12),transparent_70%)] md:h-52 md:w-52">
        <div
          aria-hidden="true"
          className="knowledge-orbit absolute inset-3 rounded-full border border-dashed border-brand/20"
        />
        <svg
          viewBox="0 0 120 120"
          className="relative h-28 w-28 text-brand md:h-32 md:w-32"
          role="img"
          aria-label={label}
        >
          <title>{label}</title>
          <path
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinejoin="round"
            d="M60 18c-12 0-22 7-26 17-7 2-12 9-12 17 0 6 3 11 7 14v8c0 10 8 18 18 20 4 7 11 12 19 12s15-5 19-12c10-2 18-10 18-20v-8c4-3 7-8 7-14 0-8-5-15-12-17-4-10-14-17-26-17z"
          />
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            d="M60 28v56M48 34c-6 6-8 14-8 22M72 34c6 6 8 14 8 22M44 58h32M50 72c3 6 7 10 10 10s7-4 10-10"
          />
          <circle cx="46" cy="48" r="2.2" fill="currentColor" />
          <circle cx="74" cy="48" r="2.2" fill="currentColor" />
          <circle cx="60" cy="52" r="2.5" fill="currentColor" />
        </svg>
      </div>
      <p className="mt-4 max-w-[14rem] text-sm font-semibold leading-6 text-foreground">{label}</p>
      <p className="mt-1 text-[11px] tracking-wide text-muted-foreground">Knowledge-Based</p>
    </div>
  );
}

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
          "relative overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-700 ease-out",
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_85%_10%,hsl(var(--brand)/0.10),transparent_55%)]"
        />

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

            <ul className="mt-7 grid gap-2.5 sm:grid-cols-3">
              {home.knowledgePoints.map((point, index) => {
                const Icon = pointIcons[index] ?? Cpu;
                return (
                  <li
                    key={point.title}
                    className={cn(
                      "group rounded-xl border border-transparent bg-background/70 p-3.5 transition-all duration-500 hover:border-brand/25 hover:bg-background",
                      visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                    )}
                    style={{ transitionDelay: `${180 + index * 90}ms` }}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-brand transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-2.5 text-[13px] font-bold leading-6">{point.title}</h3>
                    <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                      {point.description}
                    </p>
                  </li>
                );
              })}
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
              "relative mx-auto transition-all duration-700 delay-200 ease-out",
              visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-5 scale-95 opacity-0",
            )}
          >
            <KnowledgeBrainMark label={t("home.knowledgeCompanyLabel")} />
          </div>
        </div>
      </div>
    </section>
  );
}
