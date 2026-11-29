"use client";

import { useLocale } from "@/lib/i18n/provider";

export function ServiceSection() {
  const { dictionary } = useLocale();
  const stage = dictionary.home.stage;

  return (
    <section aria-labelledby="service-heading" className="border-t bg-background">
      <div className="container py-16 md:py-20">
        <p className="text-xs font-semibold tracking-wide text-brand">{stage.serviceEyebrow}</p>
        <h2 id="service-heading" className="mt-3 max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">
          {stage.serviceTitle}
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {stage.services.map((item, index) => (
            <li key={item.title}>
              <p className="font-mono text-xs text-brand">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
