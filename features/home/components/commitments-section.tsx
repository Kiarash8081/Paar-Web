"use client";

import { GraduationCap, ShieldCheck, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLocale } from "@/lib/i18n/provider";

const icons = [ShieldCheck, Wrench, GraduationCap];

export function CommitmentsSection() {
  const { dictionary } = useLocale();
  const home = dictionary.home;

  return (
    <section aria-labelledby="commitments-heading" className="border-t bg-secondary/40">
      <div className="container grid gap-10 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <SectionHeading
          id="commitments-heading"
          eyebrow={home.commitmentsEyebrow}
          title={home.commitmentsTitle}
          description={home.commitmentsSubtitle}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {home.commitments.map((item, index) => {
            const Icon = icons[index] ?? ShieldCheck;
            return (
              <div key={item.title} className="rounded-xl border bg-card p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-sm font-semibold">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
