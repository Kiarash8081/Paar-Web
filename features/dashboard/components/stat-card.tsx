"use client";

import type { LucideIcon } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { useLocale } from "@/lib/i18n/provider";

interface StatCardProps {
  label: string;
  value: number;
  hint: string;
  icon: LucideIcon;
}

export function StatCard({ label, value, hint, icon: Icon }: StatCardProps) {
  const { locale } = useLocale();

  return (
    <div className="rounded-lg border bg-card p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs text-muted-foreground sm:text-sm">{label}</p>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-secondary sm:h-9 sm:w-9">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
        <AnimatedCounter value={value} locale={locale} />
      </p>
      <p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}
