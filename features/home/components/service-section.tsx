"use client";

import { useLocale } from "@/lib/i18n/provider";

export function ServiceSection() {
  const { dictionary } = useLocale();
  const stage = dictionary.home.stage;

  return (
    <section aria-labelledby="service-heading" className="border-t bg-background">
      <div className="container py-12 md:py-20">
        <p className="text-[13px] font-semibold tracking-wide text-brand sm:text-xs">
          {stage.serviceEyebrow}
        </p>
        <h2
          id="service-heading"
          className="mt-3 max-w-xl text-[1.75rem] font-semibold leading-snug tracking-tight sm:text-3xl md:text-4xl"
        >
          {stage.serviceTitle}
        </h2>
        <ol className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 sm:gap-10 md:grid-cols-3">
          {stage.services.map((item, index) => (
            <li key={item.title} className="border-b border-border/70 pb-6 last:border-b-0 md:border-b-0 md:pb-0">
              <p className="font-mono text-xs text-brand">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-semibold leading-snug">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-muted-foreground sm:text-sm">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
