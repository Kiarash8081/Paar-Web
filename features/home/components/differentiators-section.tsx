"use client";

import { SectionHeading } from "@/components/shared/section-heading";
import { useLocale } from "@/lib/i18n/provider";

export function DifferentiatorsSection() {
  const { dictionary } = useLocale();
  const home = dictionary.home;

  const pairs: [number, number][] = [];
  for (let i = 0; i < home.differentiators.length; i += 2) {
    if (home.differentiators[i + 1]) pairs.push([i, i + 1]);
    else pairs.push([i, i]);
  }

  return (
    <section
      aria-labelledby="differentiators-heading"
      className="relative overflow-hidden bg-primary text-white"
    >
      <div className="bg-grid-invert pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container relative py-12 md:py-16">
        <SectionHeading
          id="differentiators-heading"
          eyebrow={home.differentiatorsEyebrow}
          title={home.differentiatorsTitle}
          description={home.differentiatorsSubtitle}
          tone="dark"
        />

        <ol className="mt-8 grid gap-3">
          {pairs.map(([a, b]) => {
            const left = home.differentiators[a];
            const right = home.differentiators[b];
            if (!left) return null;
            const same = a === b;
            return (
              <li key={left.title} className="rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5">
                <div className={same ? undefined : "grid gap-5 sm:grid-cols-2 sm:gap-8"}>
                  <div>
                    <span className="font-mono text-xs text-brand">{String(a + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-sm font-semibold text-white">{left.title}</h3>
                    <p className="mt-1 text-xs leading-6 text-slate-300">{left.description}</p>
                  </div>
                  {!same && right ? (
                    <div className="border-t border-white/10 pt-5 sm:border-t-0 sm:border-s sm:border-white/10 sm:ps-8 sm:pt-0">
                      <span className="font-mono text-xs text-brand">{String(b + 1).padStart(2, "0")}</span>
                      <h3 className="mt-2 text-sm font-semibold text-white">{right.title}</h3>
                      <p className="mt-1 text-xs leading-6 text-slate-300">{right.description}</p>
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
