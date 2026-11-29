"use client";

import { SectionHeading } from "@/components/shared/section-heading";
import { useLocale } from "@/lib/i18n/provider";

export function ProcessSection() {
  const { dictionary } = useLocale();
  const home = dictionary.home;
  const pairs = [
    [0, 1],
    [2, 3],
  ] as const;

  return (
    <section aria-labelledby="process-heading" className="container py-12 md:py-16">
      <SectionHeading
        id="process-heading"
        eyebrow={home.processEyebrow}
        title={home.processTitle}
        description={home.processSubtitle}
      />

      <ol className="mt-8 grid gap-3">
        {pairs.map(([a, b]) => {
          const left = home.process[a];
          const right = home.process[b];
          if (!left || !right) return null;
          return (
            <li key={left.title} className="rounded-xl border bg-card p-4 sm:p-5">
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
                <div>
                  <span className="font-mono text-xs text-brand">{String(a + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-sm font-semibold">{left.title}</h3>
                  <p className="mt-1 text-xs leading-6 text-muted-foreground">{left.description}</p>
                </div>
                <div className="border-t border-border/70 pt-5 sm:border-t-0 sm:border-s sm:ps-8 sm:pt-0">
                  <span className="font-mono text-xs text-brand">{String(b + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-sm font-semibold">{right.title}</h3>
                  <p className="mt-1 text-xs leading-6 text-muted-foreground">{right.description}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
