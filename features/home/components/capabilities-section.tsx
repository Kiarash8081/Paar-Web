"use client";

import { CircuitBoard, Cog, LayoutGrid, Route, ShieldAlert, Sun } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLocale } from "@/lib/i18n/provider";

const icons = [CircuitBoard, Cog, ShieldAlert, Route, Sun, LayoutGrid];

function pairItems<T>(items: T[]): [T, T | undefined][] {
  const pairs: [T, T | undefined][] = [];
  for (let i = 0; i < items.length; i += 2) {
    pairs.push([items[i]!, items[i + 1]]);
  }
  return pairs;
}

export function CapabilitiesSection() {
  const { dictionary } = useLocale();
  const home = dictionary.home;
  const pairs = pairItems(home.capabilities);

  return (
    <section aria-labelledby="capabilities-heading" className="container py-12 md:py-16">
      <SectionHeading
        id="capabilities-heading"
        eyebrow={home.capabilitiesEyebrow}
        title={home.capabilitiesTitle}
        description={home.capabilitiesSubtitle}
      />

      <div className="mt-8 grid gap-3">
        {pairs.map(([first, second], pairIndex) => {
          const FirstIcon = icons[pairIndex * 2] ?? CircuitBoard;
          const SecondIcon = icons[pairIndex * 2 + 1] ?? CircuitBoard;
          return (
            <div key={first.title} className="rounded-xl border bg-card p-4 sm:p-5">
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
                <div className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground">
                    <FirstIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{first.title}</h3>
                    <p className="mt-1 text-xs leading-6 text-muted-foreground">{first.description}</p>
                  </div>
                </div>
                {second ? (
                  <div className="flex gap-3 border-t border-border/70 pt-5 sm:border-t-0 sm:border-s sm:ps-8 sm:pt-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground">
                      <SecondIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold">{second.title}</h3>
                      <p className="mt-1 text-xs leading-6 text-muted-foreground">{second.description}</p>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
