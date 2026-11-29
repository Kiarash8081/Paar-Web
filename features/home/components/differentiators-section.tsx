"use client";

import { SectionHeading } from "@/components/shared/section-heading";
import { useLocale } from "@/lib/i18n/provider";

export function DifferentiatorsSection() {
  const { dictionary } = useLocale();
  const home = dictionary.home;

  return (
    <section
      aria-labelledby="differentiators-heading"
      className="relative overflow-hidden bg-primary text-white"
    >
      <div
        className="bg-grid-invert pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div className="container relative py-16 md:py-24">
        <SectionHeading
          id="differentiators-heading"
          eyebrow={home.differentiatorsEyebrow}
          title={home.differentiatorsTitle}
          description={home.differentiatorsSubtitle}
          tone="dark"
        />

        <ol className="mt-10 grid gap-x-12 md:grid-cols-2">
          {home.differentiators.map((item, index) => (
            <li key={item.title} className="flex gap-5 border-t border-white/10 py-6">
              <span className="font-mono text-xs text-brand">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
