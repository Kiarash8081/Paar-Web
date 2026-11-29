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
      <div className="container py-12 md:py-16">
        <SectionHeading
          id="commitments-heading"
          eyebrow={home.commitmentsEyebrow}
          title={home.commitmentsTitle}
          description={home.commitmentsSubtitle}
        />

        <div className="mt-8 rounded-xl border bg-card p-4 sm:p-6">
          <ul className="grid gap-5 sm:grid-cols-3 sm:gap-6">
            {home.commitments.map((item, index) => {
              const Icon = icons[index] ?? ShieldCheck;
              return (
                <li
                  key={item.title}
                  className={
                    index > 0
                      ? "border-t border-border/70 pt-5 sm:border-t-0 sm:border-s sm:ps-6 sm:pt-0"
                      : undefined
                  }
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1 text-xs leading-6 text-muted-foreground">{item.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
