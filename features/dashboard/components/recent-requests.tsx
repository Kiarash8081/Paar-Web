"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { StatusBadge } from "@/features/requests/components/status-badge";
import { useRequestsDisplay } from "@/features/requests/display";
import type { MockRequest } from "@/features/requests/types";
import { useLocale } from "@/lib/i18n/provider";

interface RecentRequestsProps {
  requests: MockRequest[];
}

export function RecentRequests({ requests }: RecentRequestsProps) {
  const { t, dir } = useLocale();
  const { requestDisplay } = useRequestsDisplay();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section className="overflow-hidden rounded-lg border bg-card" aria-labelledby="recent-requests">
      <div className="flex items-center justify-between gap-3 border-b px-5 py-4">
        <h2 id="recent-requests" className="text-sm font-semibold">
          {t("dashboard.recentTitle")}
        </h2>
        <Link
          href="/requests"
          className="inline-flex items-center gap-1 rounded-md text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t("common.viewAll")}
          <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <ul className="divide-y">
        {requests.map((request) => {
          const display = requestDisplay(request);
          return (
            <li
              key={request.id}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium" dir="ltr">
                  {request.id}
                </p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">{display.complexName}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">{display.dateLabel}</span>
                <StatusBadge status={request.status} />
              </div>
            </li>
          );
        })}
      </ul>

      <p className="border-t bg-slate-50 px-5 py-3 text-xs text-muted-foreground">
        {t("dashboard.recentNote")}
      </p>
    </section>
  );
}
