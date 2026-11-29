"use client";

import Link from "next/link";
import { Building2, ChevronLeft, ChevronRight, CircuitBoard, PlusCircle, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLocale } from "@/lib/i18n/provider";
import type { MessageKey } from "@/lib/i18n/dictionary";

const actions: { href: string; labelKey: MessageKey; icon: LucideIcon }[] = [
  { href: "/requests/new", labelKey: "dashboard.quick.newRequest", icon: PlusCircle },
  { href: "/boards", labelKey: "dashboard.quick.catalog", icon: CircuitBoard },
  { href: "/dashboard/complexes", labelKey: "dashboard.quick.complexes", icon: Building2 },
  { href: "/dashboard/profile", labelKey: "dashboard.quick.profile", icon: UserRound },
];

export function QuickActions() {
  const { t, dir } = useLocale();
  const ArrowIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <section className="overflow-hidden rounded-lg border bg-card" aria-labelledby="quick-actions">
      <div className="border-b px-5 py-4">
        <h2 id="quick-actions" className="text-sm font-semibold">
          {t("dashboard.quickTitle")}
        </h2>
      </div>
      <ul className="divide-y">
        {actions.map((action) => (
          <li key={action.href}>
            <Link
              href={action.href}
              className="flex items-center gap-3 px-5 py-3 text-sm transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <action.icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <span className="flex-1">{t(action.labelKey)}</span>
              <ArrowIcon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
