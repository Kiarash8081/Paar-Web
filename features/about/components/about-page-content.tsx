"use client";

import { HeartHandshake, ShieldCheck, Wrench } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaSection } from "@/components/shared/cta-section";
import { useLocale } from "@/lib/i18n/provider";

const valueIcons = [ShieldCheck, Wrench, HeartHandshake];

export function AboutPageContent() {
  const { t, dictionary } = useLocale();
  const about = dictionary.about;

  return (
    <>
      <div className="container py-10 md:py-14">
        <PageHeader
          title={about.title}
          description={about.description}
          breadcrumb={[{ label: t("nav.home"), href: "/" }, { label: t("nav.about") }]}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <section aria-labelledby="story-heading">
            <SectionHeading id="story-heading" eyebrow={t("nav.about")} title={about.storyTitle} />
            <div className="mt-6 space-y-4 text-sm leading-8 text-muted-foreground md:text-base">
              {about.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 border-s-2 border-brand bg-card px-4 py-3 text-sm leading-7 text-muted-foreground">
              {about.standardNote}
            </p>
          </section>

          <section
            aria-labelledby="facts-heading"
            className="relative overflow-hidden rounded-2xl bg-primary p-7 text-white sm:p-9"
          >
            <div
              className="bg-grid-invert pointer-events-none absolute inset-0 opacity-60"
              aria-hidden="true"
            />
            <div className="relative">
              <h2 id="facts-heading" className="text-sm font-semibold text-white">
                {about.factsTitle}
              </h2>
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="bg-primary p-4">
                    <dt className="text-[11px] text-slate-400">{fact.label}</dt>
                    <dd className="mt-1 text-2xl font-bold text-white">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>

        <section className="mt-16" aria-labelledby="values-heading">
          <h2
            id="values-heading"
            className="flex items-center gap-3 text-xs font-semibold text-brand"
          >
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            {about.valuesTitle}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {about.values.map((value, index) => {
              const Icon = valueIcons[index] ?? ShieldCheck;
              return (
                <div key={value.title} className="rounded-xl border bg-card p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-base font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <CtaSection />
    </>
  );
}
