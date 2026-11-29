"use client";

import { SectionHeading } from "@/components/shared/section-heading";
import { useLocale } from "@/lib/i18n/provider";

export function ProcessSection() {
  const { dictionary } = useLocale();
  const home = dictionary.home;

  return (
    <section aria-labelledby="process-heading" className="container py-16 md:py-24">
      <SectionHeading
        id="process-heading"
        eyebrow={home.processEyebrow}
        title={home.processTitle}
        description={home.processSubtitle}
      />

      <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {home.process.map((step, index) => (
          <li key={step.title} className="relative border-t-2 border-border pt-5">
            <span className="absolute -top-0.5 start-0 h-0.5 w-10 bg-brand" aria-hidden="true" />
            <span className="font-mono text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-8 text-base font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
