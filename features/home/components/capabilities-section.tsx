"use client";

import { CircuitBoard, Cog, LayoutGrid, Route, ShieldAlert, Sun } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLocale } from "@/lib/i18n/provider";

const icons = [CircuitBoard, Cog, ShieldAlert, Route, Sun, LayoutGrid];

export function CapabilitiesSection() {
  const { dictionary } = useLocale();
  const home = dictionary.home;

  return (
    <section aria-labelledby="capabilities-heading" className="container py-16 md:py-24">
      <SectionHeading
        id="capabilities-heading"
        eyebrow={home.capabilitiesEyebrow}
        title={home.capabilitiesTitle}
        description={home.capabilitiesSubtitle}
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {home.capabilities.map((capability, index) => {
          const Icon = icons[index] ?? CircuitBoard;
          return (
            <div
              key={capability.title}
              className="group relative overflow-hidden rounded-xl border bg-card p-6 transition-colors hover:border-brand/60"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-base font-semibold">{capability.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{capability.description}</p>
              <span
                className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
